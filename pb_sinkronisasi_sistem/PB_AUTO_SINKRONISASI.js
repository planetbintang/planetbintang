"use strict";
(()=>{
const PEMILIK="planetbintang";
const JEDA=90000;
const $=id=>document.getElementById(id);
let token="";
let repositori=[];
let timer=null;
let berjalan=false;
let perubahan=new Set();
let gagal=new Set();
let jumlahBerkas=0;
const waktu=()=>new Date().toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"medium"});
const status=pesan=>{$("pbStatus").textContent=pesan;};
const simpanSesi=()=>{
 if($("pbIngatSesi").checked)sessionStorage.setItem("pb_auto_token",token);
 else sessionStorage.removeItem("pb_auto_token");
};
const permintaan=async(url)=>{
 const jawaban=await fetch("https://api.github.com"+url,{
  headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28"}
 });
 const data=await jawaban.json().catch(()=>({}));
 if(!jawaban.ok)throw new Error(data.message||"GitHub HTTP "+jawaban.status);
 return data;
};
async function daftarRepositori(){
 let halaman=1,hasil=[];
 while(true){
  const batch=await permintaan("/user/repos?per_page=100&page="+halaman+"&sort=updated&affiliation=owner,collaborator,organization_member");
  hasil.push(...batch.filter(item=>item.owner&&item.owner.login.toLowerCase()===PEMILIK));
  if(batch.length<100)break;
  halaman++;
  if(halaman>20)throw new Error("Batas halaman pengamanan tercapai.");
 }
 return hasil;
}
async function periksaPohon(repo){
 const cabang=encodeURIComponent(repo.default_branch);
 const data=await permintaan("/repos/"+repo.full_name+"/git/trees/"+cabang+"?recursive=1");
 if(data.truncated)throw new Error("Daftar pohon dipotong GitHub.");
 const berkas=(data.tree||[]).filter(item=>item.type==="blob");
 const tanda=berkas.map(item=>item.path+":"+item.sha).join("|");
 const sidik=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(tanda));
 const nilai=[...new Uint8Array(sidik)].map(byte=>byte.toString(16).padStart(2,"0")).join("");
 return {jumlah:berkas.length,sidik:nilai};
}
async function periksaSemua(){
 if(!token){status("Hubungkan GitHub terlebih dahulu.");return;}
 $("pbPeriksa").disabled=true;
 status("Memeriksa daftar repositori dan perubahan cabang…");
 try{
  repositori=await daftarRepositori();
  perubahan.clear();gagal.clear();jumlahBerkas=0;
  for(let i=0;i<repositori.length;i++){
   const repo=repositori[i];
   try{
    const hasil=await periksaPohon(repo);
    const lama=localStorage.getItem("pb_auto_sidik_"+repo.full_name);
    if(lama&&lama!==hasil.sidik)perubahan.add(repo.full_name);
    localStorage.setItem("pb_auto_sidik_"+repo.full_name,hasil.sidik);
    repo.pb_jumlah=hasil.jumlah;
    jumlahBerkas+=hasil.jumlah;
   }catch(error){
    gagal.add(repo.full_name);repo.pb_gagal=error.message;
   }
   status("Memeriksa "+(i+1)+" dari "+repositori.length+" repositori…");
   tampilkan();
  }
  $("pbWaktu").textContent=waktu();
  status("Pemeriksaan selesai: "+repositori.length+" repositori; "+perubahan.size+" perubahan terdeteksi; "+gagal.size+" gagal.");
 }catch(error){status("Gagal: "+error.message);}
 finally{$("pbPeriksa").disabled=false;tampilkan();}
}
function tampilkan(){
 const cari=$("pbCari").value.toLowerCase();
 const filter=$("pbFilter").value;
 const terlihat=repositori.filter(repo=>{
  const berubah=perubahan.has(repo.full_name),gagalRepo=gagal.has(repo.full_name);
  const cocok=repo.full_name.toLowerCase().includes(cari);
  return cocok&&(filter==="semua"||(filter==="publik"&&!repo.private)||(filter==="privat"&&repo.private)||(filter==="berubah"&&berubah)||(filter==="gagal"&&gagalRepo));
 });
 $("pbJumlah").textContent=String(repositori.length);
 $("pbBerkas").textContent=String(jumlahBerkas);
 $("pbPerubahan").textContent=String(perubahan.size);
 $("pbGagal").textContent=String(gagal.size);
 const wadah=$("pbDaftar");wadah.replaceChildren();
 if(!terlihat.length){const p=document.createElement("p");p.className="kosong";p.textContent="Tidak ada repositori sesuai penyaring.";wadah.append(p);return;}
 terlihat.forEach(repo=>{
  const baris=document.createElement("article");baris.className="repo";
  const isi=document.createElement("div"),nama=document.createElement("b"),meta=document.createElement("small");
  nama.textContent=repo.full_name;
  meta.textContent=(repo.private?"Privat":"Publik")+" · cabang "+repo.default_branch+" · "+(repo.pb_jumlah??"—")+" berkas";
  isi.append(nama,meta);
  const tanda=document.createElement("span");tanda.className="tanda";
  tanda.textContent=gagal.has(repo.full_name)?"GAGAL DIPERIKSA":perubahan.has(repo.full_name)?"PERUBAHAN TERDETEKSI":"TERPANTAU √";
  baris.append(isi,tanda);wadah.append(baris);
 });
}
function mulaiPemantauan(){
 if(timer)clearInterval(timer);
 berjalan=true;
 $("pbJeda").textContent="Jeda pemantauan";
 timer=setInterval(()=>{if(berjalan)periksaSemua();},JEDA);
}
function jedaPemantauan(){
 berjalan=!berjalan;
 $("pbJeda").textContent=berjalan?"Jeda pemantauan":"Lanjutkan pemantauan";
 status(berjalan?"Pemantauan dilanjutkan.":"Pemantauan otomatis dijeda.");
}
async function hubungkan(){
 token=$("pbToken").value.trim()||sessionStorage.getItem("pb_auto_token")||"";
 if(!token){status("Masukkan token GitHub terlebih dahulu.");return;}
 try{
  const akun=await permintaan("/user");
  if(akun.login.toLowerCase()!==PEMILIK)throw new Error("Token bukan milik akun planetbintang.");
  simpanSesi();
  status("Terhubung sebagai "+akun.login+". Memulai pemantauan…");
  await periksaSemua();
  mulaiPemantauan();
 }catch(error){status("Koneksi gagal: "+error.message);}
}
function imporSemua(){
 status("Membuka PB INTI. Gunakan tab Repositori untuk menghubungkan dan mengimpor seluruh isi repositori.");
 window.location.href="../index.html#repositoriTab";
}
function kirimPerubahan(){
 status("Membuka PB INTI untuk mengirim perubahan lokal yang telah ditinjau.");
 window.location.href="../index.html#repositoriTab";
}
function mulai(){
 $("pbHubungkan").addEventListener("click",hubungkan);
 $("pbPeriksa").addEventListener("click",periksaSemua);
 $("pbJeda").addEventListener("click",jedaPemantauan);
 $("pbCari").addEventListener("input",tampilkan);
 $("pbFilter").addEventListener("change",tampilkan);
 $("pbImpor").addEventListener("click",imporSemua);
 $("pbKirim").addEventListener("click",kirimPerubahan);
 const tersimpan=sessionStorage.getItem("pb_auto_token");
 if(tersimpan)$("pbToken").value=tersimpan;
 window.PB_AUTO_SINKRONISASI={periksa:periksaSemua,jeda:jedaPemantauan};
}
document.addEventListener("DOMContentLoaded",mulai);
})();
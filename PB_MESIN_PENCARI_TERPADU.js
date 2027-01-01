(function(){
"use strict";
if(window.PB_MESIN_PENCARI_TERPADU)return;
const PEMILIK="planetbintang";
const URL_PENGELOLA="https://raw.githubusercontent.com/planetbintang/pb_/io/PB_PENGELOLA_DIREKTORI.js";
const URL_FILEMANAJER="https://github.com/planetbintang/pb_/blob/io/PB_PUSAT_SISTEM.html";
const URL_PENCARIAN="https://github.com/planetbintang/pencarianutama.pb/tree/io/pencarianutama";
let pengelolaSiap=null;
let pencarianTerakhir="";
const pilih=id=>document.getElementById(id);
function buat(tag,kelas,isi){
 const el=document.createElement(tag);
 if(kelas)el.className=kelas;
 if(isi!==undefined)el.textContent=isi;
 return el;
}
function tautan(teks,url){
 const a=buat("a","pb_cari_tautan",teks);
 a.href=url;
 a.target="_blank";
 a.rel="noopener noreferrer";
 return a;
}
function buatPanel(){
 if(pilih("pb_mesin_pencari_terpadu"))return;
 const induk=document.querySelector(".utama")||document.querySelector("main")||document.body;
 const panel=buat("section","pb_mesin_pencari");
 panel.id="pb_mesin_pencari_terpadu";
 panel.setAttribute("aria-label","Mesin pencari terpadu PlanetBintang");
 const kepala=buat("div","pb_cari_kepala");
 kepala.append(buat("strong","","|√| MESIN PENCARI PB"),buat("span","","Pencarian folder, subfolder, repositori, dan berkas"));
 const form=buat("form","pb_cari_form");
 const masukan=buat("input","pb_cari_masukan");
 masukan.type="search";
 masukan.id="pb_kata_pencarian_terpadu";
 masukan.placeholder="Cari nama folder, subfolder, repositori, atau berkas";
 masukan.autocomplete="off";
 masukan.setAttribute("aria-label","Kata pencarian seluruh sistem PB");
 const lokal=buat("button","pb_cari_tombol","Cari tampilan ini");
 lokal.type="submit";
 const semua=buat("button","pb_cari_tombol pb_cari_semua","Cari seluruh direktori PB");
 semua.type="button";
 form.append(masukan,lokal,semua);
 const status=buat("p","pb_cari_status","Pencarian lokal siap. Pencarian seluruh direktori memindai peta repositori pb_ saat diminta.");
 status.id="pb_status_pencarian_terpadu";
 const hasil=buat("div","pb_cari_hasil");
 hasil.id="pb_hasil_pencarian_terpadu";
 const pintasan=buat("nav","pb_cari_pintasan");
 pintasan.setAttribute("aria-label","Sumber sistem pencarian");
 pintasan.append(tautan("Pusat FileManajer pb_",URL_FILEMANAJER),tautan("Repositori Pencarian Utama",URL_PENCARIAN));
 panel.append(kepala,form,status,hasil,pintasan);
 const judul=induk.querySelector(".judul_halaman");
 if(judul&&judul.parentNode===induk)judul.after(panel);
 else induk.prepend(panel);
 form.addEventListener("submit",e=>{
  e.preventDefault();
  cariLokal(masukan.value);
 });
 semua.addEventListener("click",()=>cariDirektori(masukan.value));
 masukan.addEventListener("keydown",e=>{
  if(e.key==="Escape"){masukan.value="";hasil.replaceChildren();status.textContent="Pencarian dibersihkan.";}
 });
}
function kumpulkanLokal(){
 const daftar=[];
 document.querySelectorAll(".pohon a,.daftar a,.daftar .kartu,.dokumen h2,.dokumen li").forEach(el=>{
  const nama=(el.textContent||"").trim();
  const url=el.href||"";
  if(nama)daftar.push({nama:nama,url:url,asal:"Tampilan folder aktif"});
 });
 const judul=document.querySelector(".judul_halaman h1");
 if(judul)daftar.push({nama:judul.textContent,url:location.href,asal:"Folder aktif"});
 return daftar;
}
function bersihkanKata(teks){
 return String(teks||"").normalize("NFKC").toLocaleLowerCase("id").trim();
}
function cariLokal(kata){
 const q=bersihkanKata(kata);
 const hasil=pilih("pb_hasil_pencarian_terpadu");
 const status=pilih("pb_status_pencarian_terpadu");
 hasil.replaceChildren();
 if(!q){status.textContent="Masukkan kata yang ingin dicari.";return;}
 const cocok=kumpulkanLokal().filter(x=>bersihkanKata(x.nama).includes(q));
 status.textContent=cocok.length+" hasil ditemukan pada tampilan folder aktif.";
 tampilkanHasil(cocok,hasil);
}
function tampilkanHasil(daftar,target){
 target.replaceChildren();
 if(!daftar.length){target.append(buat("p","pb_cari_kosong","Tidak ada hasil yang cocok."));return;}
 daftar.slice(0,100).forEach(item=>{
  const baris=buat("article","pb_cari_item");
  const judul=buat("strong","",item.nama);
  const asal=buat("small","",item.asal||"Direktori PB");
  baris.append(judul,asal);
  if(item.url)baris.append(tautan("Buka sumber",item.url));
  target.append(baris);
 });
}
function muatPengelola(){
 if(window.PB_PENGELOLA_DIREKTORI)return Promise.resolve(window.PB_PENGELOLA_DIREKTORI);
 if(pengelolaSiap)return pengelolaSiap;
 pengelolaSiap=new Promise((resolve,reject)=>{
  const lama=document.querySelector('script[data-pb-pengelola="aktif"]');
  if(lama){lama.addEventListener("load",()=>window.PB_PENGELOLA_DIREKTORI?resolve(window.PB_PENGELOLA_DIREKTORI):reject(new Error("Antarmuka pengelola direktori belum tersedia.")),{once:true});return;}
  const skrip=document.createElement("script");
  skrip.src=URL_PENGELOLA;
  skrip.async=true;
  skrip.dataset.pbPengelola="aktif";
  skrip.onload=()=>window.PB_PENGELOLA_DIREKTORI?resolve(window.PB_PENGELOLA_DIREKTORI):reject(new Error("Modul direktori dimuat tanpa antarmuka pencarian."));
  skrip.onerror=()=>reject(new Error("Modul direktori pb_ tidak dapat dimuat."));
  document.head.append(skrip);
 });
 return pengelolaSiap;
}
async function cariDirektori(kata){
 const q=String(kata||"").trim();
 const status=pilih("pb_status_pencarian_terpadu");
 const hasil=pilih("pb_hasil_pencarian_terpadu");
 if(!q){status.textContent="Masukkan kata pencarian sebelum memindai.";return;}
 pencarianTerakhir=q;
 status.textContent="Menghubungkan pengelola direktori pb_…";
 hasil.replaceChildren();
 try{
  const api=await muatPengelola();
  status.textContent="Memindai repositori yang tercatat pada peta pb_…";
  await api.pindaiSemua();
  api.cariSemua(q);
  const teks=pilih("pb_hasil_struktur");
  const baris=(teks?teks.textContent:"").split("\n").filter(Boolean);
  const data=baris.filter(x=>x.includes("/")&&(x.includes("[DIR]")||x.includes("[FILE]"))).map(x=>({nama:x,asal:"FileManajer pb_",url:""}));
  tampilkanHasil(data,hasil);
  status.textContent=(data.length||0)+" hasil direktori untuk “"+q+"”. Pencarian mengikuti pohon repositori yang berhasil dipindai.";
 }catch(e){
  status.textContent="Pencarian direktori gagal: "+e.message+" Gunakan panel Pengendali Direktori pb_ untuk memeriksa status pemindaian.";
 }
}
function mulai(){
 buatPanel();
 window.PB_MESIN_PENCARI_TERPADU={
  cariLokal:cariLokal,
  cariDirektori:cariDirektori,
  muatPengelola:muatPengelola,
  sumber:{filemanager:URL_FILEMANAJER,pencarian:URL_PENCARIAN},
  status:()=>({siap:true,pencarian_terakhir:pencarianTerakhir})
 };
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mulai,{once:true});
else mulai();
})();
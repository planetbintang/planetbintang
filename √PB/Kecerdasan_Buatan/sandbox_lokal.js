(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s);
const awalan="pb_sandbox_";
const komponen=[
 ["ruang_kerja_ai","Ruang Kerja AI","Sesi dan riwayat kerja lokal."],
 ["pemetaan_fungsi","Pemetaan Fungsi","Pemetaan perintah ke kemampuan lokal."],
 ["katalog_konektor","Katalog Konektor","Katalog 23 penyedia sebagai metadata; bukan koneksi aktif."],
 ["orkestrator_runtime","Orkestrator Runtime","Menjalankan perintah lokal melalui daftar izin."],
 ["pengembangan_integrasi","Pengembangan Integrasi","Validasi teks, JSON, dan berkas yang diimpor."],
 ["penyimpanan_terpadu","Penyimpanan Terpadu","Penyimpanan lokal pada peramban."],
 ["analitik_pemantauan","Analitik dan Pemantauan","Log, hitungan operasi, dan ekspor audit."],
 ["pengelola_plugin","Pengelola Plugin","Mengaktifkan atau menonaktifkan fungsi sandbox lokal."]
];
const fungsiLokal=["bantuan","status","waktu","rencana","validasi_json","simpan","baca","hapus","daftar","hitung","ringkas","hash","ekspor"];
let operasi=JSON.parse(localStorage.getItem(awalan+"log")||"[]");
let aktif=new Set(JSON.parse(localStorage.getItem(awalan+"aktif")||JSON.stringify(komponen.map(x=>x[0]))));
const aman=(v)=>String(v??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function catat(perintah,status,hasil){operasi.unshift({waktu:new Date().toISOString(),perintah,status,hasil:String(hasil).slice(0,1200)});operasi=operasi.slice(0,200);localStorage.setItem(awalan+"log",JSON.stringify(operasi));gambarLog();}
function buat(tag,kelas,teks){const e=document.createElement(tag);if(kelas)e.className=kelas;if(teks!==undefined)e.textContent=teks;return e;}
function panel(){
 if($("#panelSandbox"))return;
 const area=$(".utama"),footer=area&&area.querySelector("footer");if(!area)return;
 const p=buat("section","panel");p.id="panelSandbox";
 const kepala=buat("div","panel_judul"),judul=buat("div");
 judul.append(buat("p","alis","RUNTIME MANDIRI · TANPA API EKSTERNAL"),buat("h2","","Kotak Sandbox √PB"),buat("p","","Jalankan fungsi lokal langsung di peramban. Tidak memerlukan akun, API, basis data, atau peladen lain."));
 const status=buat("div","status_integrasi");status.id="statusSandbox";status.textContent="Memulai runtime lokal…";kepala.append(judul,status);
 const ringkas=buat("div","sandbox_ringkas");
 [["Komponen lokal","8"],["Perintah lokal",String(fungsiLokal.length)],["Alat GPT terdata","265 · katalog"],["Keterampilan GPT","141 · katalog"]].forEach(([a,b])=>{const c=buat("article","");c.append(buat("small","",a),buat("strong","",b));ringkas.append(c);});
 const daftar=buat("div","sandbox_komponen");daftar.id="daftarKomponenSandbox";
 const areaKerja=buat("div","sandbox_area"),kiri=buat("div","sandbox_terminal");
 kiri.append(buat("h3","","Terminal Perintah Lokal"),buat("p","sandbox_petunjuk","Ketik bantuan untuk melihat perintah. Gunakan Ctrl + Enter untuk menjalankan."));
 const input=buat("textarea","sandbox_masukan");input.id="perintahSandbox";input.rows=4;input.placeholder="Contoh: rencana Bangun sistem penyimpanan lokal";
 const tombol=buat("div","sandbox_tombol"),jalan=buat("button","tombol utama_tombol","Jalankan perintah");jalan.id="jalankanSandbox";jalan.type="button";
 const bersih=buat("button","tombol sekunder","Bersihkan keluaran");bersih.id="bersihkanSandbox";bersih.type="button";tombol.append(jalan,bersih);
 const keluaran=buat("pre","sandbox_keluaran");keluaran.id="keluaranSandbox";keluaran.textContent="√PB Sandbox siap. Seluruh perintah yang tercantum berjalan lokal.";
 kiri.append(input,tombol,keluaran);
 const kanan=buat("aside","sandbox_penyimpanan");kanan.append(buat("h3","","Penyimpanan dan Audit"));
 const aksi=buat("div","sandbox_tombol"),ekspor=buat("button","tombol sekunder","Ekspor data lokal"),impor=buat("button","tombol sekunder","Impor data lokal");
 ekspor.type=impor.type="button";ekspor.id="eksporSandbox";impor.id="imporSandbox";aksi.append(ekspor,impor);
 const file=buat("input");file.type="file";file.accept="application/json";file.hidden=true;file.id="berkasSandbox";
 const log=buat("div","sandbox_log");log.id="logSandbox";kanan.append(aksi,file,log);
 areaKerja.append(kiri,kanan);p.append(kepala,ringkas,buat("h3","judul_kecil","Delapan Komponen Inti Aktif Lokal"),daftar,areaKerja);
 if(footer)area.insertBefore(p,footer);else area.append(p);
 daftar.replaceChildren(...komponen.map(x=>kartuKomponen(x)));
 jalan.addEventListener("click",jalankan);input.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter")jalankan();});
 bersih.addEventListener("click",()=>{keluaran.textContent="Keluaran dibersihkan.";});
 ekspor.addEventListener("click",eksporData);impor.addEventListener("click",()=>file.click());file.addEventListener("change",imporData);
 $("#statusSandbox").textContent="AKTIF LOKAL · "+aktif.size+"/8 komponen · jaringan eksternal tidak digunakan.";
 gambarLog();
}
function kartuKomponen(x){const a=buat("article","sandbox_kartu"),bar=buat("div","sandbox_kartu_bar");bar.append(buat("b","",x[1]));const tombol=buat("button","sandbox_aktif",aktif.has(x[0])?"Aktif":"Nonaktif");tombol.type="button";tombol.setAttribute("aria-pressed",String(aktif.has(x[0])));tombol.addEventListener("click",()=>{if(aktif.has(x[0]))aktif.delete(x[0]);else aktif.add(x[0]);localStorage.setItem(awalan+"aktif",JSON.stringify([...aktif]));tombol.textContent=aktif.has(x[0])?"Aktif":"Nonaktif";tombol.setAttribute("aria-pressed",String(aktif.has(x[0])));$("#statusSandbox").textContent="AKTIF LOKAL · "+aktif.size+"/8 komponen.";catat("ubah_status:"+x[0],"berhasil",aktif.has(x[0])?"diaktifkan":"dinonaktifkan");});bar.append(tombol);a.append(bar,buat("p","",x[2]));return a;}
function gambarLog(){const area=$("#logSandbox");if(!area)return;area.replaceChildren();if(!operasi.length){area.append(buat("p","kosong","Belum ada operasi sandbox."));return;}operasi.slice(0,12).forEach(x=>{const a=buat("div","sandbox_log_baris");a.append(buat("b","",x.perintah),buat("small","",new Date(x.waktu).toLocaleString("id-ID")+" · "+x.status));area.append(a);});}
function rencana(teks){const t=teks.toLocaleLowerCase("id"),hasil=["Analisis tujuan dan batasan instruksi"];if(/data|simpan|basis|berkas/.test(t))hasil.push("Tentukan struktur data dan ruang penyimpanan lokal");if(/tampilan|halaman|situs|antarmuka/.test(t))hasil.push("Petakan elemen antarmuka dan perilaku pengguna");if(/kode|program|fungsi|integrasi/.test(t))hasil.push("Petakan fungsi lokal dan validasi masukan");hasil.push("Jalankan langkah yang tersedia di sandbox","Verifikasi keluaran dan catat audit");return hasil;}
function hitung(teks){
 const token=teks.match(/\d+(?:\.\d+)?|[()+\-*/%]/g);if(!token||token.join("")!==teks.replace(/\s/g,""))throw Error("Ekspresi hanya boleh berisi angka dan operator + - * / % serta tanda kurung.");
 let pos=0;function primer(){const t=token[pos++];if(t==="("){const v=tambah();if(token[pos++]!==")")throw Error("Kurung tidak berpasangan.");return v;}if(t==="-")return -primer();if(t==="+")return primer();if(!t||Number.isNaN(Number(t)))throw Error("Angka tidak sah.");return Number(t);}
 function kali(){let v=primer();while(["*","/","%"].includes(token[pos])){const o=token[pos++],b=primer();if((o==="/"||o==="%")&&b===0)throw Error("Pembagian dengan nol tidak diizinkan.");v=o==="*"?v*b:o==="/"?v/b:v%b;}return v;}
 function tambah(){let v=kali();while(["+","-"].includes(token[pos])){const o=token[pos++],b=kali();v=o==="+"?v+b:v-b;}return v;}
 const hasil=tambah();if(pos!==token.length||!Number.isFinite(hasil))throw Error("Ekspresi tidak lengkap atau hasil tidak terbatas.");return hasil;
}
async function jalankan(){
 const input=$("#perintahSandbox"),teks=input.value.trim();if(!teks)return;
 const pisah=teks.indexOf(" "),nama=(pisah<0?teks:teks.slice(0,pisah)).toLowerCase(),isi=pisah<0?"":teks.slice(pisah+1).trim();
 let hasil="",status="berhasil";
 try{
  if(!fungsiLokal.includes(nama))throw Error("Perintah tidak dikenal. Ketik bantuan.");
  const pemetaan={validasi_json:"pengembangan_integrasi",rencana:"orkestrator_runtime",simpan:"penyimpanan_terpadu",baca:"penyimpanan_terpadu",hapus:"penyimpanan_terpadu",daftar:"penyimpanan_terpadu",hash:"pemetaan_fungsi",ringkas:"ruang_kerja_ai",hitung:"orkestrator_runtime",ekspor:"analitik_pemantauan",status:"pengelola_plugin"};
  const kom=pemetaan[nama];if(kom&&!aktif.has(kom))throw Error("Komponen "+kom+" sedang nonaktif. Aktifkan pada daftar komponen.");
  switch(nama){
   case "bantuan":hasil="PERINTAH SANDBOX LOKAL\nstatus — status komponen dan penyimpanan\nwaktu — waktu perangkat\nrencana <instruksi> — susun rencana lokal\nvalidasi_json <teks JSON> — periksa JSON\nsimpan <kunci> = <nilai> — simpan data\nbaca <kunci> — baca data\nhapus <kunci> — hapus data tertentu\ndaftar — daftar kunci tersimpan\nhitung <ekspresi> — hitung aritmetika aman\nringkas <teks> — hitung kata dan karakter\nhash <teks> — sidik SHA-256 jika tersedia\nekspor — unduh cadangan lokal";break;
   case "status":hasil="RUNTIME LOKAL AKTIF\nKomponen: "+aktif.size()+"/8\nPerintah: "+fungsiLokal.length+"\nCatatan audit: "+operasi.length+"\nPenyimpanan: "+(typeof localStorage!=="undefined"?"tersedia":"tidak tersedia")+"\nPemanggilan jaringan: tidak dilakukan.";break;
   case "waktu":hasil=new Date().toLocaleString("id-ID",{dateStyle:"full",timeStyle:"long"});break;
   case "rencana":if(!isi)throw Error("Masukkan instruksi setelah perintah rencana.");hasil=rencana(isi).map((x,i)=>(i+1)+". "+x).join("\n");break;
   case "validasi_json":{const v=JSON.parse(isi);hasil="JSON sah. Tipe akar: "+(Array.isArray(v)?"larik":v===null?"null":typeof v)+".";break;}
   case "simpan":{const m=isi.match(/^([\w.:-]{1,80})\s*=\s*([\s\S]*)$/);if(!m)throw Error("Format: simpan nama_kunci = nilai");localStorage.setItem(awalan+"data:"+m[1],m[2]);hasil="Data tersimpan pada kunci "+m[1]+".";break;}
   case "baca":{if(!isi)throw Error("Masukkan nama kunci.");const v=localStorage.getItem(awalan+"data:"+isi);hasil=v===null?"Kunci tidak ditemukan.":v;break;}
   case "hapus":{if(!isi)throw Error("Masukkan nama kunci.");const k=awalan+"data:"+isi;if(!localStorage.getItem(k))throw Error("Kunci tidak ditemukan.");localStorage.removeItem(k);hasil="Kunci "+isi+" dihapus dari penyimpanan lokal.";break;}
   case "daftar":{const k=Object.keys(localStorage).filter(x=>x.startsWith(awalan+"data:"));hasil=k.length?k.map(x=>x.slice((awalan+"data:").length)).join("\n"):"Belum ada data tersimpan.";break;}
   case "hitung":hasil=String(hitung(isi));break;
   case "ringkas":if(!isi)throw Error("Masukkan teks.");hasil="Karakter: "+isi.length+"\nKata: "+(isi.match(/\S+/g)||[]).length+"\nBaris: "+isi.split(/\r?\n/).length+"\nAwal teks: "+isi.slice(0,500);break;
   case "hash":if(!isi)throw Error("Masukkan teks.");if(!crypto.subtle)throw Error("SHA-256 memerlukan konteks aman HTTPS atau localhost.");{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(isi));hasil=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");}break;
   case "ekspor":eksporData();hasil="Proses ekspor cadangan lokal dimulai.";break;
  }
 }catch(e){status="gagal";hasil="GALAT: "+e.message;}
 $("#keluaranSandbox").textContent="√PB SANDBOX · "+status.toUpperCase()+"\n> "+teks+"\n\n"+hasil;
 catat(teks,status,hasil);
}
function eksporData(){const data={nama:"Cadangan Sandbox √PB",versi:1,dibuat_pada:new Date().toISOString(),data:Object.keys(localStorage).filter(k=>k.startsWith(awalan)).reduce((o,k)=>(o[k]=localStorage.getItem(k),o),{})};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),a=buat("a");a.href=url;a.download="cadangan_sandbox_planetbintang.json";a.click();URL.revokeObjectURL(url);}
function imporData(e){const f=e.target.files&&e.target.files[0];if(!f)return;const baca=new FileReader();baca.onload=()=>{try{const d=JSON.parse(baca.result);if(!d.data||typeof d.data!=="object")throw Error("Format cadangan tidak sah.");Object.entries(d.data).forEach(([k,v])=>{if(k.startsWith(awalan)&&typeof v==="string")localStorage.setItem(k,v);});operasi=JSON.parse(localStorage.getItem(awalan+"log")||"[]");aktif=new Set(JSON.parse(localStorage.getItem(awalan+"aktif")||"[]"));panel();$("#keluaranSandbox").textContent="Cadangan berhasil diimpor.";catat("impor_cadangan","berhasil","Data lokal dipulihkan.");}catch(err){$("#keluaranSandbox").textContent="Impor gagal: "+err.message;}};baca.readAsText(f);e.target.value="";}
window.PB_SANDBOX={jalankan:(perintah)=>{const i=$("#perintahSandbox");if(!i)return {status:"belum_siap"};i.value=perintah;return jalankan();},daftarFungsi:()=>[...fungsiLokal],status:()=>({mode:"lokal",komponen_aktif:[...aktif],tanpa_jaringan:true})};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",panel);else panel();
})();
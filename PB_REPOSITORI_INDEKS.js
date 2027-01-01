(function(){
"use strict";
const KUNCI="PB_PUSAT_DATA_V1";
const DASAR={folder:2877,html:2877,css:2877};
const KATEGORI=["folder","file","baris_kode","sistem","produksi","akuntansi","pelaporan","kesalahan","perbaikan"];
let data={events:[]};
let memori=[];
function baca(){try{const s=localStorage.getItem(KUNCI);if(s){const p=JSON.parse(s);if(p&&Array.isArray(p.events))data=p}}catch(e){data.events=memori}return data}
function simpan(){try{localStorage.setItem(KUNCI,JSON.stringify(data))}catch(e){memori=data.events.slice(-500)}}
function catat(jenis,jumlah,arah,keterangan,menu){const e={waktu:Date.now(),jenis:jenis,jumlah:validasiJumlah(Number(jumlah))?Math.floor(Number(jumlah)):1,arah:arah,keterangan:String(keterangan||"").slice(0,180),menu:menu||"PUSAT"};data.events.push(e);data.events=data.events.slice(-4000);simpan();perbaruiSemua();return e}
function angka(n){return new Intl.NumberFormat("id-ID").format(n||0)}
function deskripsi(menu,bagian,sub){
const nama=sub||bagian||menu||"PUSAT SISTEM";
const isi={
PBPRODUK:"Katalog, pengelolaan, produksi, inventaris, pembaruan, dan pelaporan produk.",
PBKEUANGAN:"Pencatatan transaksi, jurnal, buku besar, anggaran, rekonsiliasi, dan laporan keuangan.",
PBACCT:"Identitas, autentikasi, otorisasi, sesi, dan audit akses akun.",
PBSISTEMOPERASI:"Pengelolaan proses, perangkat, penyimpanan, keamanan, pemantauan, dan dokumentasi sistem.",
PBASTORAGE:"Pusat penyimpanan, metadata, inventaris berkas, sinkronisasi, cadangan, dan pemulihan.",
PBAMESIN:"Mesin pencarian, pemrosesan data, otomatisasi, integrasi, dan analitik.",
PBASQ:"Standar mutu, pengujian, validasi, audit, dan tindak lanjut perbaikan.",
PBBOARD:"Papan kendali, indikator kinerja, status pekerjaan, dan analitik aktivitas.",
PBPERUSAHAAN:"Manajemen organisasi, layanan, kemitraan, informasi, dan pelaporan."
};
return {nama:nama,ringkas:isi[menu]||"Pusat pengelolaan, dokumentasi, pemantauan, pengembangan, integrasi, dan pelaporan untuk "+nama+".",fitur:["Manajemen dan pengaturan data","Penghitungan jumlah, total, rata-rata, minimum, maksimum, dan perubahan","Produksi, pencatatan, akuntansi, serta pelaporan sesuai data masukan","Pengembangan modul, dokumentasi, dan catatan versi","Analisis kesalahan, rekomendasi solusi, dan validasi perbaikan","Pusat INPUTOUTPUT untuk merekam aktivitas secara terukur"]};
}
function hitungHalaman(){const html=document.documentElement.outerHTML;const teks=document.body?document.body.innerText:"";const angkaTeks=(teks.match(/[0-9]/g)||[]).length;const huruf=(teks.match(/\p{L}/gu)||[]).length;const simbol=(teks.match(/[^\p{L}\p{N}\s]/gu)||[]).length;const titik=(html.match(/\./g)||[]).length;return {baris:html.split("\n").length,titik:titik,teks:huruf,angka:angkaTeks,simbol:simbol}}
function periode(n){const now=new Date();const hasil=[];for(let i=n-1;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);hasil.push({awal:d.getTime(),label:d.toLocaleDateString("id-ID",{month:"short",year:"2-digit"})})}return hasil}
function kelompok(daftar,bucket){return bucket.map((b,i)=>{const akhir=i+1<bucket.length?bucket[i+1].awal:Date.now()+86400000;const item=daftar.filter(e=>e.waktu>=b.awal&&e.waktu<akhir);return {masuk:item.filter(e=>e.arah==="masuk").reduce((s,e)=>s+e.jumlah,0),keluar:item.filter(e=>e.arah==="keluar").reduce((s,e)=>s+e.jumlah,0)}})}
function gambar(canvas,bucket,values){
 if(!canvas)return;
 const w=Math.max(320,canvas.clientWidth||600);
 const h=Math.max(200,canvas.clientHeight||260);
 const ratio=Math.min(2,window.devicePixelRatio||1);
 canvas.width=Math.round(w*ratio);
 canvas.height=Math.round(h*ratio);
 const c=canvas.getContext("2d");
 if(!c)return;
 c.setTransform(ratio,0,0,ratio,0,0);
 c.clearRect(0,0,w,h);
 const kiri=46,kanan=16,atas=42,bawah=36;
 const lebar=Math.max(1,w-kiri-kanan),tinggi=Math.max(1,h-atas-bawah);
 const maks=Math.max(1,...values.flatMap(v=>[v.masuk,v.keluar]));
 c.font="11px Arial";
 c.textBaseline="middle";
 c.strokeStyle="#e5edf8";
 c.fillStyle="#647e9e";
 c.lineWidth=1;
 for(let i=0;i<=4;i++){
  const y=atas+tinggi*i/4;
  c.beginPath();c.moveTo(kiri,y);c.lineTo(w-kanan,y);c.stroke();
  c.textAlign="right";
  c.fillText(angka(Math.round(maks*(4-i)/4)),kiri-9,y);
 }
 const seri=[["masuk","Masukan","#1764c5"],["keluar","Keluaran","#75a9e8"]];
 seri.forEach(([k,nama,warna],index)=>{
  const xLegenda=kiri+index*112;
  c.fillStyle=warna;
  c.beginPath();c.arc(xLegenda+5,18,4,0,Math.PI*2);c.fill();
  c.textAlign="left";c.fillStyle="#456487";c.font="11px Arial";
  c.fillText(nama,xLegenda+15,18);
  c.strokeStyle=warna;c.fillStyle=warna;c.lineWidth=2.5;
  c.lineJoin="round";c.lineCap="round";c.beginPath();
  values.forEach((v,i)=>{
   const x=kiri+(values.length<2?0:i*lebar/(values.length-1));
   const y=atas+tinggi-(v[k]/maks)*tinggi;
   if(i===0)c.moveTo(x,y);else c.lineTo(x,y);
  });
  c.stroke();
  values.forEach((v,i)=>{
   const x=kiri+(values.length<2?0:i*lebar/(values.length-1));
   const y=atas+tinggi-(v[k]/maks)*tinggi;
   c.beginPath();c.arc(x,y,3.2,0,Math.PI*2);
   c.fillStyle="#fff";c.fill();c.strokeStyle=warna;c.lineWidth=2;c.stroke();
  });
 });
 c.font="10px Arial";c.fillStyle="#7187a3";c.textAlign="center";
 const langkah=Math.max(1,Math.ceil(bucket.length/6));
 values.forEach((v,i)=>{
  if(i%langkah===0||i===values.length-1){
   const x=kiri+(values.length<2?0:i*lebar/(values.length-1));
   c.fillText(bucket[i].label,x,h-15);
  }
 });
}function panelMarkup(root,ctx){const home=root.id==="pbRepoIndeks";root.classList.add("pb_indeks");root.innerHTML="<h2>|√|<span class='pb_nama'></span>|√=INPUTOUTPUT</h2><p class='pb_deskripsi'></p><div class='pb_fitur'></div><div class='pb_metrik'></div><div class='pb_alat_grafik'><label>Periode grafik <select class='pb_periode'><option value='3'>Kuartal · 3 bulan</option><option value='6' selected>Semester · 6 bulan</option><option value='12'>12 bulan</option></select></label><span class='pb_status'>Garis biru: masukan · biru muda: keluaran · pembaruan 30 detik</span></div><canvas class='pb_grafik' role='img' aria-label='Grafik garis aktivitas masukan dan keluaran sistem PB'></canvas><form class='pb_io'><label>Arah<select name='arah'><option value='masuk'>Masukan</option><option value='keluar'>Keluaran</option></select></label><label>Jenis aktivitas<select name='jenis'></select></label><label>Jumlah<input name='jumlah' type='number' min='1' step='1' value='1' required></label><label>Keterangan<input name='keterangan' maxlength='180' placeholder='Catatan aktivitas'></label><button type='submit'>Catat aktivitas</button></form><p class='pb_catatan'>Data aktivitas disimpan pada penyimpanan lokal peramban. Snapshot struktur awal: "+angka(DASAR.folder)+" folder sistem, "+angka(DASAR.html)+" berkas HTML, dan "+angka(DASAR.css)+" berkas CSS. Nilai ini adalah inventaris saat pembentukan, bukan hitungan langsung seluruh perubahan GitHub. Baris, titik, huruf, angka, dan simbol di bawah adalah penghitungan tampilan halaman aktif, bukan pemindaian seluruh sumber kode repositori.</p><p class='pb_catatan pb_diagnostik'>Pemeriksaan sistem dan pemulihan tampilan aktif.</p><h3>Riwayat aktivitas</h3><ol class='pb_log'></ol>";
root.querySelector(".pb_nama").textContent=ctx.nama;root.querySelector(".pb_deskripsi").textContent=ctx.ringkas;const fitur=root.querySelector(".pb_fitur");ctx.fitur.forEach(t=>{const p=document.createElement("p");p.textContent="√ "+t;fitur.appendChild(p)});const sel=root.querySelector("[name=jenis]");KATEGORI.forEach(k=>{const o=document.createElement("option");o.value=k;o.textContent=k.replace("_"," ");sel.appendChild(o)});root.querySelector(".pb_periode").addEventListener("change",perbaruiSemua);root.querySelector(".pb_io").addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(e.currentTarget);catat(fd.get("jenis"),fd.get("jumlah"),fd.get("arah"),fd.get("keterangan"),ctx.nama);e.currentTarget.reset();root.querySelector("[name=jumlah]").value="1"});root._pbContext=ctx}
function hitungMinimum(a){return a.length?Math.min(...a):0}
function hitungMaksimum(a){return a.length?Math.max(...a):0}
function hitungMedian(a){if(!a.length)return 0;const b=a.slice().sort((x,y)=>x-y);const m=Math.floor(b.length/2);return b.length%2?b[m]:(b[m-1]+b[m])/2}
function hitungJumlah(a){return a.reduce((s,n)=>s+n,0)}
function hitungRataRata(a){return a.length?hitungJumlah(a)/a.length:0}
function hitungPersentase(a,b){return b?Math.round(a/b*10000)/100:0}
function hitungSelisih(a,b){return a-b}
function hitungLaju(a,b){return b?a/b:0}
function hitungRentang(a){return a.length?hitungMaksimum(a)-hitungMinimum(a):0}
function hitungKuartal(d){return Math.floor(d.getMonth()/3)+1}
function hitungSemester(d){return d.getMonth()<6?1:2}
function hitungHari(d){return Math.floor(d.getTime()/86400000)}
function validasiJumlah(n){return Number.isFinite(Number(n))&&Number(n)>0&&Number.isInteger(Number(n))}
function formatPersen(n){return Number(n||0).toFixed(2)+"%"}
function formatWaktu(t){return new Date(t).toLocaleString("id-ID")}
function jumlahJenis(es,k){return es.filter(e=>e.jenis===k).reduce((s,e)=>s+e.jumlah,0)}
function hitungAkumulasi(es){return es.map(e=>e.jumlah).reduce((s,n)=>s+n,0)}
function ringkasan(){const es=data.events;const nilai=es.map(e=>e.jumlah);const masuk=es.filter(e=>e.arah==="masuk").reduce((s,e)=>s+e.jumlah,0);const keluar=es.filter(e=>e.arah==="keluar").reduce((s,e)=>s+e.jumlah,0);const hit=es.reduce((s,e)=>s+e.jumlah,0);const rata=es.length?hit/es.length:0;const jenis={};es.forEach(e=>jenis[e.jenis]=(jenis[e.jenis]||0)+e.jumlah);return {masuk:masuk,keluar:keluar,aktif:es.length,total:hit,rata:rata,minimum:hitungMinimum(nilai),maksimum:hitungMaksimum(nilai),median:hitungMedian(nilai),jenis:jenis}}
function perbarui(root){if(!root||!root.querySelector(".pb_metrik"))return;const s=ringkasan(),lokal=hitungHalaman(),met=root.querySelector(".pb_metrik");const kartu=[["Masukan",s.masuk],["Keluaran",s.keluar],["Aktivitas aktif",s.aktif],["Total hitungan",s.total],["Folder sistem (snapshot)",DASAR.folder],["HTML sistem (snapshot)",DASAR.html],["CSS sistem (snapshot)",DASAR.css],["Rata-rata/event",s.rata.toFixed(2)],["Baris tampilan",lokal.baris],["Titik",lokal.titik],["Nilai minimum",s.minimum],["Nilai maksimum",s.maksimum],["Median aktivitas",s.median],["Huruf teks",lokal.teks],["Angka",lokal.angka],["Simbol",lokal.simbol],["Folder tercatat",s.jenis.folder||0],["Berkas tercatat",s.jenis.file||0],["Baris kode tercatat",s.jenis.baris_kode||0],["Sistem tercatat",s.jenis.sistem||0],["Kesalahan",s.jenis.kesalahan||0],["Perbaikan tercatat",s.jenis.perbaikan||0]];met.innerHTML="";kartu.forEach(x=>{const a=document.createElement("article"),b=document.createElement("b"),sm=document.createElement("small");b.textContent=angka(Number(x[1])||0);sm.textContent=x[0];a.append(b,sm);met.append(a)});const n=Number(root.querySelector(".pb_periode").value)||6;const buck=periode(n),vals=kelompok(data.events,buck);gambar(root.querySelector(".pb_grafik"),buck,vals);const log=root.querySelector(".pb_log");log.innerHTML="";data.events.slice(-12).reverse().forEach(e=>{const li=document.createElement("li");li.textContent=formatWaktu(e.waktu)+" · "+e.arah+" · "+e.jenis+" · "+angka(e.jumlah)+" · "+e.menu+" · "+e.keterangan;log.append(li)})}
function perbaruiSemua(){baca();document.querySelectorAll(".pb_indeks").forEach(perbarui)}
function diagnostik(){const masalah=[];if(!document.querySelector("main"))masalah.push("Elemen utama tidak ditemukan");if(!document.title)masalah.push("Judul halaman belum ditetapkan");if(!document.querySelector("meta[name=viewport]"))masalah.push("Meta viewport belum tersedia");return masalah}
document.addEventListener("PB_DATA_BERUBAH",perbaruiSemua);
function mulai(){baca();let root=document.getElementById("pbRepoIndeks");const body=document.body;if(!root&&body&&body.dataset&&body.dataset.pusat!==undefined){root=document.createElement("section");root.id="pb_indeks_halaman";const main=document.querySelector(".utama")||document.querySelector("main")||body;const head=main.querySelector(".judul_halaman")||main.firstElementChild;if(head&&head.parentNode)head.parentNode.insertBefore(root,head.nextSibling);else main.prepend(root)}if(root){const ctx=deskripsi(body.dataset.menu,body.dataset.bagian,body.dataset.subbagian);panelMarkup(root,ctx);let sudah=false;try{sudah=sessionStorage.getItem("PB_VISIT_"+location.pathname)==="1"}catch(e){}if(!sudah){catat("file",1,"keluar","Halaman dibuka",ctx.nama);try{sessionStorage.setItem("PB_VISIT_"+location.pathname,"1")}catch(e){}}}const masalah=diagnostik();const info=root&&root.querySelector(".pb_diagnostik");if(info)info.textContent=masalah.length?"Temuan pemeriksaan: "+masalah.join("; ")+". Periksa judul, elemen utama, dan meta viewport.":"√ Pemeriksaan struktur dasar lulus. Pemulihan otomatis membangun panel dan menggambar ulang grafik; perubahan kode sumber tetap memerlukan tinjauan.";if(masalah.length)catat("kesalahan",masalah.length,"masuk",masalah.join("; "),"DIAGNOSTIK");window.addEventListener("error",e=>catat("kesalahan",1,"masuk",e.message||"Kesalahan JavaScript","DIAGNOSTIK"));window.addEventListener("unhandledrejection",e=>catat("kesalahan",1,"masuk",String(e.reason||"Promise gagal"),"DIAGNOSTIK"));perbaruiSemua();setInterval(perbaruiSemua,30000);window.addEventListener("resize",perbaruiSemua)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mulai);else mulai();
window.PB_INDEKS={catat:catat,perbarui:perbaruiSemua,ringkasan:ringkasan,kuartal:function(){return hitungKuartal(new Date())},semester:function(){return hitungSemester(new Date())},rasio:function(){const s=ringkasan();return s.keluar?s.masuk/s.keluar:0},jumlahJenis:function(jenis){return jumlahJenis(data.events,jenis)},rentang:function(){return hitungRentang(data.events.map(e=>e.jumlah))}};
})();

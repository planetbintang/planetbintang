/* PUSAT PENGENDALIAN TERPADU PLANETBINTANG */
"use strict";
(()=>{
const $=id=>document.getElementById(id);
const kunci="planetbintang_pusat_kendali_terpadu_v1";
const sistem=[
{nama:"Kernel IO",id:"io",cek:()=>!!window.PusatKontrolIO},
{nama:"Mesin Aktivitas",id:"aktivitas",cek:()=>!!window.MesinAktivitas},
{nama:"Aturan Aktivitas",id:"aturan",cek:()=>!!window.MesinAktivitasTerpadu},
{nama:"Sistem Kertas",id:"kertas",cek:()=>!!window.SistemKertas},
{nama:"Tata Kertas",id:"tata_kertas",cek:()=>!!window.PengaturanTampilanKertas},
{nama:"Penyimpanan",id:"storage",cek:()=>!!window.localStorage},
{nama:"Jaringan",id:"jaringan",cek:()=>navigator.onLine},
{nama:"Kalender",id:"kalender",cek:()=>!!window.Intl},
{nama:"Halaman",id:"halaman",cek:()=>!!location.pathname}
];
const s={indeks:0,jejak:[],kueri:"",byte:0,mulai:Date.now()};
const bersih=(v,n=300)=>String(v??"").replace(/[\r\n]/g," ").slice(0,n);
const tanggal=()=>new Date().toLocaleDateString("id-ID",{dateStyle:"full"});
const jam=()=>new Date().toLocaleTimeString("id-ID",{hour12:false});
function pesan(v){$("pesanKendaliTerpadu").textContent=v;}
function simpan(){try{localStorage.setItem(kunci,JSON.stringify({versi:1,indeks:s.indeks,jejak:s.jejak.slice(0,300)}));}catch{pesan("Penyimpanan riwayat lokal penuh atau tidak tersedia.");}}
function muat(){try{const d=JSON.parse(localStorage.getItem(kunci)||"null");if(d?.versi===1&&Array.isArray(d.jejak)){s.jejak=d.jejak.slice(0,300);s.indeks=Number(d.indeks)||0;}}catch{}}
function catat(sumber,arah,aktivitas,hasil,detail=""){
const x={indeks:++s.indeks,waktu:new Date().toISOString(),jam:jam(),sumber,arah,aktivitas,hasil,detail:bersih(detail)};
s.jejak.unshift(x);if(s.jejak.length>500)s.jejak.length=500;simpan();gambarJejak();gambarRingkasan();
window.dispatchEvent(new CustomEvent("planetbintang:kendali_terpadu",{detail:x}));return x;
}
function statusSistem(){return sistem.map(x=>({id:x.id,nama:x.nama,aktif:Boolean(x.cek())}));}
function indeks(){
const a=[];statusSistem().forEach((x,i)=>a.push({indeks:"S."+String(i+1).padStart(2,"0"),sistem:x.nama,lokasi:x.id,status:x.aktif?"AKTIF":"MENUNGGU"}));
(window.MesinAktivitas?.ruang?.()||[]).forEach((x,i)=>a.push({indeks:"R."+String(i+1).padStart(3,"0"),sistem:x.jenis,lokasi:x.nama,status:x.status||"TERDAFTAR"}));
(window.SistemKertas?.daftar?.()||[]).forEach(x=>a.push({indeks:"K."+x.indeks,sistem:"KERTAS",lokasi:x.luar?.nama||x.id,status:x.publik?"PUBLIK":"LOKAL"}));
performance.getEntriesByType("resource").slice(-60).forEach((x,i)=>a.push({indeks:"W."+String(i+1).padStart(3,"0"),sistem:"SUMBER WEB",lokasi:x.name,status:"TERAMATI"}));
return a;
}
function gambarIndeks(){
const t=$("tabelIndeksTerpadu"),q=s.kueri.toLowerCase();t.replaceChildren();
const a=indeks().filter(x=>(x.indeks+" "+x.sistem+" "+x.lokasi+" "+x.status).toLowerCase().includes(q)).slice(0,120);
if(!a.length){const r=t.insertRow(),c=r.insertCell();c.colSpan=4;c.textContent="Tidak ada indeks yang cocok.";return;}
a.forEach(x=>{const r=t.insertRow();[x.indeks,x.sistem,x.lokasi,x.status].forEach(v=>{const c=r.insertCell();c.textContent=String(v);});});
}
function gambarJejak(){
const t=$("tabelJejakTerpadu");t.replaceChildren();const a=s.jejak.slice(0,60);
if(!a.length){const r=t.insertRow(),c=r.insertCell();c.colSpan=6;c.textContent="Belum ada catatan.";return;}
a.forEach(x=>{const r=t.insertRow();[x.indeks,x.jam,x.sumber,x.arah,x.aktivitas,x.hasil].forEach(v=>{const c=r.insertCell();c.textContent=String(v);});});
$("kendaliJumlahJejak").textContent=a.length+" CATATAN";
}
function gambarRingkasan(){
const a=statusSistem();$("kendaliJumlahSistem").textContent=a.filter(x=>x.aktif).length+"/"+a.length;
$("kendaliJumlahAturan").textContent=window.MesinAktivitasTerpadu?.status?.().aturanTersedia??0;
$("kendaliJumlahAktivitas").textContent=s.jejak.length;
const d=new Date();$("kendaliIndeksWaktu").textContent=d.getHours()*3600+d.getMinutes()*60+d.getSeconds();
$("kendaliWaktuLengkap").textContent=tanggal()+" · "+jam();$("kendaliProtokol").textContent=location.protocol.toUpperCase().replace(":","");
}
function gambarGrafik(){
const c=$("grafikKendaliTerpadu"),w=c.clientWidth||600,h=145,r=window.devicePixelRatio||1;c.width=w*r;c.height=h*r;
const x=c.getContext("2d");x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);x.strokeStyle="#dceaf5";
for(let y=12;y<h;y+=30){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke();}
const a=Array(20).fill(0),now=Date.now();s.jejak.forEach(v=>{const n=Math.floor((now-Date.parse(v.waktu))/30000);if(n>=0&&n<a.length)a[a.length-1-n]++;});
const m=Math.max(3,...a),step=w/a.length;x.fillStyle="#1688ce";a.forEach((v,i)=>{const hgt=v/m*(h-25);x.fillRect(i*step+step*.16,h-12-hgt,step*.66,hgt);});
}
function laju(){
let b=0;performance.getEntriesByType("resource").forEach(x=>b+=x.transferSize||0);
const now=Date.now(),l=Math.max(0,(b-s.byte)/Math.max(.1,(now-s.mulai)/1000));s.byte=b;s.mulai=now;
$("kendaliBitDetik").textContent=Math.round(l*8).toLocaleString("id-ID")+" bit/s";
$("kendaliMbDetik").textContent=(l/1048576).toFixed(5)+" MB/s";$("kendaliGbDetik").textContent=(l/1073741824).toFixed(7)+" GB/s";
}
function masukkan(d){
if(!d||!String(d.nama||"").trim())throw Error("Nama masukan wajib diisi.");
const io=window.PusatKontrolIO;if(!io?.masukkan)throw Error("Kernel IO belum tersedia.");
const x=io.masukkan({jenis:d.jenis,nama:bersih(d.nama,240),nilai:bersih(d.nilai,12000),ukuran:Number(d.ukuran)||0});
catat("KERNEL IO","MASUK","masukkan","DITERIMA",x.nama);pesan("Masukan diteruskan dengan indeks "+x.indeks+".");return x;
}
function keluarkan(){const io=window.PusatKontrolIO;if(!io?.prosesAntrean)throw Error("Kernel keluaran belum tersedia.");io.prosesAntrean();catat("KERNEL IO","KELUAR","proses_antrean","DIPROSES");pesan("Antrean keluaran diproses.");}
function ekspor(){
const isi={sistem:"PLANETBINTANG_PUSAT_KENDALI",versi:1,waktu:new Date().toISOString(),status:statusSistem(),indeks:indeks(),jejak:s.jejak};
const a=document.createElement("a"),u=URL.createObjectURL(new Blob([JSON.stringify(isi,null,2)],{type:"application/json"}));
a.href=u;a.download="jejak_pusat_kendali.aeea";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);catat("PUSAT KENDALI","KELUAR","ekspor","BERHASIL");
}
function peristiwa(){
["planetbintang:aktivitas","planetbintang:aktivitas_terpadu","planetbintang:kertas","planetbintang:tampilan"].forEach(n=>window.addEventListener(n,e=>catat("INTEGRASI","MASUK",n,"TERAMATI",e.detail?.aksi||e.detail?.aktivitas||"peristiwa")));
window.addEventListener("online",()=>catat("JARINGAN","MASUK","online","TERHUBUNG"));
window.addEventListener("offline",()=>catat("JARINGAN","KELUAR","offline","TERPUTUS"));
window.addEventListener("planetbintang:semua_aturan_siap",e=>{catat("ATURAN","MASUK","pemuatan_aturan","SELESAI",e.detail?.berhasil+" berkas");});
document.addEventListener("visibilitychange",()=>catat("HALAMAN","MASUK","visibilitas",document.hidden?"LATAR":"AKTIF"));
document.addEventListener("click",e=>{const x=e.target.closest("[data-kendali-aksi]");if(x)catat("ANTARMUKA","MASUK",x.dataset.kendaliAksi,"TERCATAT",x.id);},true);
}
function formulir(){
$("formKendaliTerpadu").addEventListener("submit",e=>{e.preventDefault();try{masukkan({jenis:$("kendaliJenis").value,nama:$("kendaliNama").value,nilai:$("kendaliNilai").value,ukuran:$("kendaliUkuran").value});e.target.reset();$("kendaliUkuran").value="0";}catch(g){pesan("Masukan ditolak: "+g.message);}});
$("kendaliKeluarkan").addEventListener("click",()=>{try{keluarkan();}catch(g){pesan(g.message);}});
$("kendaliSegarkan").addEventListener("click",()=>{gambarRingkasan();gambarIndeks();gambarGrafik();laju();catat("PUSAT KENDALI","MASUK","segarkan","SELESAI");});
$("kendaliEkspor").addEventListener("click",ekspor);
$("kendaliKueri").addEventListener("input",e=>{s.kueri=bersih(e.target.value,200);gambarIndeks();});
}
function api(){
window.PusatPengendalianTerpadu=Object.freeze({
status:()=>({sistem:statusSistem(),jumlahIndeks:indeks().length,jejak:s.jejak.length,aturan:window.MesinAktivitasTerpadu?.status?.()||null}),
daftar:indeks,cari:q=>{s.kueri=bersih(q,200).toLowerCase();return indeks().filter(x=>(x.indeks+" "+x.sistem+" "+x.lokasi).toLowerCase().includes(s.kueri));},
masukkan,keluarkan,catat,ekspor,baca:i=>s.jejak.find(x=>x.indeks===Number(i))||null,
tulis:(asal,isi)=>catat(asal,"MASUK","tulis","DITERIMA",isi),ubah:(asal,isi)=>catat(asal,"MASUK","ubah","DIPERBARUI",isi),
pindah:(asal,tujuan)=>catat(asal,"KELUAR","pindah","MENUJU "+bersih(tujuan)),
simpan:()=>{simpan();catat("PUSAT KENDALI","KELUAR","simpan","TERSIMPAN")},
jaringan:()=>({online:navigator.onLine,protokol:location.protocol,host:location.host})
});
}
function mulai(){
muat();peristiwa();formulir();api();$("statusKendaliTerpadu").textContent="PENGENDALIAN AKTIF";
catat("PUSAT KENDALI","MASUK","inisialisasi","AKTIF",location.pathname);
gambarRingkasan();gambarIndeks();gambarJejak();gambarGrafik();laju();
setInterval(()=>{gambarRingkasan();gambarGrafik();laju();},5000);
setInterval(()=>{$("kendaliWaktuLengkap").textContent=tanggal()+" · "+jam();},1000);
window.addEventListener("resize",gambarGrafik);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mulai,{once:true});else mulai();
})();
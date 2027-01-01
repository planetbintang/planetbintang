/* Registri sistem PlanetBintang — pemetaan komponen, dependensi, dan pemeriksaan kesiapan. */
(function(akar){
"use strict";
const PB=akar.PB||(akar.PB={});
const catatan=new Map();
const dependensi=new Map();
const statusSah=new Set(["TERSEDIA","AKTIF","TERTUNDA","GAGAL","DINONAKTIFKAN"]);
function teks(v,n){if(typeof v!=="string"||!v.trim())throw new TypeError(n+" wajib diisi.");return v.trim();}
function bekukan(v){return Object.freeze(v);}
function daftar(definisi){
 if(!definisi||typeof definisi!=="object")throw new TypeError("Definisi sistem tidak sah.");
 const id=teks(definisi.id,"Identitas").toLowerCase();
 if(!/^[a-z][a-z0-9_]*$/.test(id))throw new TypeError("Identitas hanya boleh memakai huruf kecil, angka, dan garis bawah.");
 const nama=teks(definisi.nama,"Nama sistem");
 const versi=teks(definisi.versi||"1.0.0","Versi");
 const status=teks(definisi.status||"TERSEDIA","Status").toUpperCase();
 if(!statusSah.has(status))throw new TypeError("Status sistem tidak dikenal.");
 const butuh=Array.isArray(definisi.dependensi)?Array.from(new Set(definisi.dependensi.map(x=>teks(x,"Dependensi")))):[];
 const item=bekukan({id,nama,versi,status,dependensi:bekukan(butuh),jalur:definisi.jalur||"",keterangan:definisi.keterangan||"",waktu:new Date().toISOString()});
 catatan.set(id,item);dependensi.set(id,butuh);
 return item;
}
function ambil(id){return catatan.get(teks(id,"Identitas").toLowerCase())||null;}
function semua(){return Array.from(catatan.values(),x=>({...x,dependensi:[...x.dependensi]}));}
function ubahStatus(id,status){
 id=teks(id,"Identitas").toLowerCase();status=teks(status,"Status").toUpperCase();
 if(!statusSah.has(status))throw new TypeError("Status sistem tidak dikenal.");
 const lama=ambil(id);if(!lama)throw new Error("Sistem belum terdaftar: "+id);
 const baru=bekukan({...lama,status,waktu:new Date().toISOString()});catatan.set(id,baru);return baru;
}
function urutan(){
 const hasil=[],sementara=new Set(),tetap=new Set();
 function kunjungi(id){
  if(tetap.has(id))return;
  if(sementara.has(id))throw new Error("Siklus dependensi ditemukan pada "+id);
  if(!catatan.has(id))throw new Error("Dependensi belum terdaftar: "+id);
  sementara.add(id);
  for(const tujuan of dependensi.get(id)||[])kunjungi(tujuan);
  sementara.delete(id);tetap.add(id);hasil.push(id);
 }
 for(const id of catatan.keys())kunjungi(id);
 return hasil;
}
function periksa(){
 const hasil=Array.from(catatan.values()).map(item=>{
  const hilang=item.dependensi.filter(id=>!catatan.has(id));
  return {id:item.id,status:item.status,dependensiHilang:hilang,lulus:hilang.length===0&&item.status!=="GAGAL"};
 });
 let siklus=null;
 try{urutan();}catch(e){siklus=e.message;}
 return bekukan({jumlah:hasil.length,aktif:hasil.filter(x=>x.status==="AKTIF").length,gagal:hasil.filter(x=>!x.lulus).length,siklus,komponen:bekukan(hasil.map(bekukan)),status:hasil.every(x=>x.lulus)&&!siklus?"LULUS":"PERLU_PERBAIKAN"});
}
function muatInti(){
 if(!PB.akar)throw new Error("Mesin akar harus dimuat sebelum registri.");
 const inti=[
  {id:"mesin_akar",nama:"Mesin Akar",versi:PB.akar.versi,status:"AKTIF",jalur:".planetbintang/inti/mesin_akar.js"},
  {id:"protokol_pb",nama:"Protokol PB",versi:PB.versi||"1.0.0",status:"AKTIF",jalur:".planetbintang/protokol_pb/mesin_protokol_pb.js"},
  {id:"antarmuka_utama",nama:"Antarmuka Utama",versi:"1.0.0",status:"AKTIF",dependensi:["mesin_akar"],jalur:"index.html"},
  {id:"penyimpanan",nama:"Penyimpanan Peramban",versi:"1.0.0",status:"TERSEDIA",dependensi:["mesin_akar"],jalur:"mesin_ai/mesin.js"},
  {id:"runtime",nama:"Runtime PlanetBintang",versi:"1.0.0",status:"TERSEDIA",dependensi:["mesin_akar","protokol_pb"],jalur:".planetbintang/runtime"},
  {id:"keamanan",nama:"Validasi dan Keamanan Jalur",versi:"1.0.0",status:"AKTIF",dependensi:["mesin_akar"],jalur:".planetbintang/inti/mesin_akar.js"},
  {id:"integrasi_ai",nama:"Integrasi Layanan AI",versi:"1.0.0",status:"TERTUNDA",dependensi:["mesin_akar","keamanan"],jalur:"mesin_ai/mesin.js"}
 ];
 inti.forEach(daftar);return periksa();
}
PB.registriSistem=bekukan({daftar,ambil,semua,ubahStatus,urutan,periksa,muatInti});
if(typeof akar.dispatchEvent==="function"&&typeof akar.CustomEvent==="function")akar.dispatchEvent(new CustomEvent("pb:registri:siap",{detail:{versi:"1.0.0"}}));
})(globalThis);

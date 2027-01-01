"use strict";
/*
 * Gerbang layanan PlanetBintang WebPanel.
 * Node.js 20+, pustaka bawaan saja. Ikat ke loopback dan gunakan proksi HTTPS
 * yang menghapus header masuk lalu menyuntikkan identitas sesi tepercaya.
 */
const http=require("node:http");
const crypto=require("node:crypto");
const PORT=Number(process.env.PB_PANEL_PORT||8787);
const HOST=process.env.PB_PANEL_HOST||"127.0.0.1";
const ASAL=new Set((process.env.PB_PANEL_ORIGIN||"https://planetbintang.github.io").split(",").map(v=>v.trim()).filter(Boolean));
const HEADER_IDENTITAS="x-pb-authenticated-user";
const BATAS=32*1024;
const mulai=Date.now();
let penyedia=null;
try{if(process.env.PB_PANEL_ADAPTER){penyedia=require(process.env.PB_PANEL_ADAPTER);}}catch(e){console.error("Adaptor server gagal dimuat:",e.message);}
function kirim(res,kode,isi){res.writeHead(kode,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Content-Security-Policy":"default-src 'none'; frame-ancestors 'none'"});res.end(JSON.stringify(isi));}
function identitas(req){const v=String(req.headers[HEADER_IDENTITAS]||"").trim();return /^[a-zA-Z0-9_.@-]{1,120}$/.test(v)?v:null;}
function asal(req){const v=req.headers.origin;if(!v)return true;return ASAL.has(v);}
function isi(req){return new Promise((resolve,reject)=>{let teks="";req.on("data",b=>{teks+=b;if(Buffer.byteLength(teks)>BATAS){reject(Error("Ukuran permintaan melewati batas"));req.destroy();}});req.on("end",()=>{try{resolve(teks?JSON.parse(teks):{});}catch{reject(Error("Badan permintaan harus berupa JSON sah"));}});req.on("error",reject);});}
function catat(pengguna,aksi,hasil){console.log(JSON.stringify({waktu:new Date().toISOString(),pengguna,aksi,hasil}));}
const server=http.createServer(async(req,res)=>{
 if(!asal(req))return kirim(res,403,{kesalahan:"Asal permintaan tidak diizinkan"});
 if(req.method==="OPTIONS"){res.writeHead(204,{"Access-Control-Allow-Origin":req.headers.origin||"","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Allow-Credentials":"true","Vary":"Origin"});return res.end();}
 if(req.headers.origin){res.setHeader("Access-Control-Allow-Origin",req.headers.origin);res.setHeader("Access-Control-Allow-Credentials","true");res.setHeader("Vary","Origin");}
 const jalur=new URL(req.url,"http://localhost").pathname;
 if(req.method==="GET"&&jalur==="/status")return kirim(res,200,{nama:"PlanetBintang WebPanel",status:"aktif",versi:"1.0.0",waktu:new Date().toISOString(),waktuAktifDetik:Math.floor((Date.now()-mulai)/1000),runtime:"PlanetBintang .L",adaptorTerpasang:Boolean(penyedia)});
 const pengguna=identitas(req);
 if(!pengguna)return kirim(res,401,{kesalahan:"Sesi administrator tidak terverifikasi oleh proksi tepercaya"});
 if(req.method==="GET"&&jalur==="/api/server/ringkasan"){
  if(!penyedia||typeof penyedia.ringkasan!=="function")return kirim(res,503,{kesalahan:"Adaptor VPS belum dipasang"});
  try{return kirim(res,200,await penyedia.ringkasan({pengguna}));}catch(e){catat(pengguna,"server.ringkasan","gagal");return kirim(res,502,{kesalahan:"Gagal membaca ringkasan server"});}
 }
 if(req.method==="POST"&&jalur==="/terminal/permintaan"){
  try{const badan=await isi(req);if(typeof badan.perintah!=="string"||badan.perintah.length>300)return kirim(res,400,{kesalahan:"Permintaan tidak sah"});
   catat(pengguna,"terminal.permintaan","ditolak");
   return kirim(res,501,{status:"tidak_dijalankan",pesan:"Eksekusi terminal dinonaktifkan. Hubungkan penyedia operasi yang menerapkan daftar perintah eksplisit dan persetujuan administrator."});
  }catch(e){return kirim(res,400,{kesalahan:e.message});}
 }
 if(req.method==="POST"&&jalur.startsWith("/api/")){
  catat(pengguna,"api.mutasi","ditolak");
  return kirim(res,501,{status:"belum_diterapkan",pesan:"Operasi mutasi dinonaktifkan sampai adaptor khusus layanan, pemeriksaan izin, dan audit diuji."});
 }
 return kirim(res,404,{kesalahan:"Rute tidak ditemukan"});
});
server.listen(PORT,HOST,()=>console.log("WebPanel API aktif di http://"+HOST+":"+PORT));

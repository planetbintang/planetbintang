/* API WebPanel PlanetBintang .L — Node.js bawaan, tanpa dependensi pihak ketiga. */
import http from "node:http";
import os from "node:os";
import crypto from "node:crypto";
import { konfigurasi } from "./konfigurasi.mjs";
import { Penyimpanan } from "./penyimpanan.mjs";

const simpanan = new Penyimpanan(konfigurasi.direktoriData);
const daftarKoleksi = ["situs","domain","dns","sertifikat","aplikasi","layanan","jadwal","basisdata","berkas","ftp","email","keamanan","cadangan","catatan","pengguna","tagihan"];
const waktuMulai = Date.now();
const audit = [];
const jawab = (res,kode,data) => { res.writeHead(kode,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}); res.end(JSON.stringify(data)); };
function cocokRahasia(a,b) {
  if(!a || !b) return false;
  const x=Buffer.from(a), y=Buffer.from(b);
  return x.length===y.length && crypto.timingSafeEqual(x,y);
}
function terautentikasi(req) {
  const nilai=req.headers.authorization||"";
  return cocokRahasia(nilai.startsWith("Bearer ")?nilai.slice(7):"",konfigurasi.token);
}
function catat(req,aksi,hasil="berhasil") {
  audit.push({waktu:new Date().toISOString(),alamat:req.socket.remoteAddress||"tidak diketahui",aksi,hasil});
  if(audit.length>500) audit.shift();
}
async function badan(req) {
  let teks="",ukuran=0;
  for await (const bagian of req) { ukuran+=bagian.length; if(ukuran>konfigurasi.batasBadan) throw Object.assign(new Error("Ukuran permintaan melebihi batas."),{status:413}); teks+=bagian; }
  if(!teks) return {};
  try { return JSON.parse(teks); } catch { throw Object.assign(new Error("Format JSON tidak sah."),{status:400}); }
}
function asal(req,res) {
  const sumber=req.headers.origin;
  if(sumber && konfigurasi.asalDiizinkan.includes(sumber)) {
    res.setHeader("Access-Control-Allow-Origin",sumber);
    res.setHeader("Vary","Origin");
    res.setHeader("Access-Control-Allow-Headers","Authorization, Content-Type");
    res.setHeader("Access-Control-Allow-Methods","GET, POST, PUT, DELETE, OPTIONS");
  }
}
function informasiSistem() {
  return {nama:"PlanetBintang .L",status:"aktif",versi:"1.0.0",waktu:new Date().toISOString(),lamaAktifDetik:Math.floor((Date.now()-waktuMulai)/1000),sistem:os.platform(),arsitektur:os.arch(),jumlahCpu:os.cpus().length,bebanRataRata:os.loadavg(),memoriTotal:os.totalmem(),memoriBebas:os.freemem(),namaPeladen:os.hostname()};
}
const server=http.createServer(async(req,res)=>{
  asal(req,res);
  if(req.method==="OPTIONS"){res.writeHead(204);return res.end();}
  const url=new URL(req.url,"http://localhost");
  try {
    if(url.pathname==="/status" && req.method==="GET") return jawab(res,200,informasiSistem());
    if(!terautentikasi(req)){catat(req,"akses_api","ditolak");return jawab(res,401,{kesalahan:"Autentikasi diperlukan."});}
    if(url.pathname==="/data" && req.method==="GET") return jawab(res,200,{koleksi:daftarKoleksi});
    const cocok=url.pathname.match(/^\/data\/([a-z]+)$/);
    if(cocok) {
      const nama=cocok[1];
      if(req.method==="GET") return jawab(res,200,{data:await simpanan.baca(nama)});
      if(req.method==="POST") { const isi=await badan(req); const data=await simpanan.baca(nama); data.push({id:crypto.randomUUID(),dibuat:new Date().toISOString(),...isi}); await simpanan.tulis(nama,data); catat(req,"tambah_"+nama); return jawab(res,201,{data}); }
      if(req.method==="PUT") { const isi=await badan(req); if(Array.isArray(isi.data)){const data=isi.data.map(x=>({...x,id:x.id||crypto.randomUUID()}));await simpanan.tulis(nama,data);catat(req,"sinkron_"+nama);return jawab(res,200,{data});} if(!isi.id) return jawab(res,400,{kesalahan:"ID data wajib diisi."}); const data=await simpanan.baca(nama),i=data.findIndex(x=>x.id===isi.id); if(i<0)return jawab(res,404,{kesalahan:"Data tidak ditemukan."}); data[i]={...data[i],...isi,diubah:new Date().toISOString()}; await simpanan.tulis(nama,data); catat(req,"ubah_"+nama); return jawab(res,200,{data}); }
      if(req.method==="DELETE") { const id=url.searchParams.get("id"); if(!id)return jawab(res,400,{kesalahan:"ID wajib diisi."}); const data=await simpanan.baca(nama),hasil=data.filter(x=>x.id!==id); if(hasil.length===data.length)return jawab(res,404,{kesalahan:"Data tidak ditemukan."}); await simpanan.tulis(nama,hasil); catat(req,"hapus_"+nama); return jawab(res,200,{data:hasil}); }
    }
    if(url.pathname==="/terminal/permintaan" && req.method==="POST") {
      const {perintah}=await badan(req);
      const aman={"status":()=>informasiSistem(),"waktu":()=>({waktu:new Date().toISOString()}),"versi":()=>({versi:"1.0.0",nama:"WebPanel PlanetBintang .L"}),"daftar_layanan":()=>({layanan:["web","api","penyimpanan"],keterangan:"Daftar komponen API, bukan pemeriksaan daemon sistem."})};
      if(typeof perintah!=="string" || !Object.hasOwn(aman,perintah)) return jawab(res,400,{kesalahan:"Perintah tidak termasuk daftar aman.",perintahDiizinkan:Object.keys(aman)});
      catat(req,"terminal_"+perintah); return jawab(res,200,{hasil:aman[perintah](),dieksekusi:false,keterangan:"Informasi dihasilkan oleh API; tidak menjalankan shell sistem."});
    }
    if(url.pathname==="/audit" && req.method==="GET") return jawab(res,200,{catatan:audit.slice(-100).reverse()});
    return jawab(res,404,{kesalahan:"Rute tidak ditemukan."});
  } catch(e) { return jawab(res,e.status||500,{kesalahan:e.message||"Kesalahan internal."}); }
});
await simpanan.siapkan();
if(!konfigurasi.token) {
  console.error("PANEL_TOKEN wajib diatur. Peladen tidak dijalankan tanpa token.");
  process.exit(1);
}
server.listen(konfigurasi.port,konfigurasi.host,()=>console.log(`WebPanel API aktif pada http://${konfigurasi.host}:${konfigurasi.port}`));

const BATAS_JSON=65536;
const METODE=new Set(["GET","POST","PUT","PATCH","DELETE"]);
const NAMA=/^[a-z][a-z0-9_]{1,79}$/;
const AWAL_BACA=/^(daftar_|periksa_|validasi_|cari_|ambil_|baca_|buka_|unduh_|status_|uji_|hitung_|analisis_|bandingkan_)/;
const AWAL_HAPUS=/^(hapus_|cabut_|tutup_|putuskan_|akhiri_)/;
const AWAL_UBAH=/^(ubah_|perbarui_)/;
const AWAL_PATCH=/^(atur_|aktifkan_|nonaktifkan_|konfigurasi_|setel_)/;
function tentukanMetode(definisi){
 const nama=typeof definisi==="string"?definisi:definisi.nama;
 const eksplisit=typeof definisi==="object"&&definisi.metode?String(definisi.metode).toUpperCase():null;
 if(eksplisit&&METODE.has(eksplisit))return eksplisit;
 if(AWAL_BACA.test(nama))return "GET";
 if(AWAL_HAPUS.test(nama))return "DELETE";
 if(AWAL_UBAH.test(nama))return "PUT";
 if(AWAL_PATCH.test(nama))return "PATCH";
 return "POST";
}
const json=(isi,status=200)=>new Response(JSON.stringify(isi),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
async function bacaJson(request){
 const panjang=Number(request.headers.get("content-length")||0);
 if(panjang>BATAS_JSON)throw new Error("Ukuran permintaan terlalu besar.");
 const teks=await request.text();
 if(new TextEncoder().encode(teks).length>BATAS_JSON)throw new Error("Ukuran permintaan terlalu besar.");
 const nilai=teks?JSON.parse(teks):{};
 if(!nilai||typeof nilai!=="object"||Array.isArray(nilai))throw new Error("Masukan harus berupa objek.");
 return nilai;
}
export function buatGerbangPlugin({daftarPlugin,autentikasi,otorisasi,verifikasiCsrf,penangan,catatAudit,asalDiizinkan=[]}={}){
 if(!Array.isArray(daftarPlugin)||typeof autentikasi!=="function"||typeof otorisasi!=="function"||typeof verifikasiCsrf!=="function"||typeof catatAudit!=="function"||!penangan||typeof penangan!=="object")throw new TypeError("Gerbang memerlukan registri, autentikasi, otorisasi, verifikasi CSRF, penangan, dan audit.");
 const asal=new Set(asalDiizinkan);
 const semuaOperasi=daftarPlugin.reduce((jumlah,p)=>jumlah+(p.operasi||[]).length,0);
 const hitungPenangan=()=>daftarPlugin.reduce((jumlah,p)=>jumlah+(p.operasi||[]).filter(op=>typeof penangan[p.id+":"+(typeof op==="string"?op:op.nama)]==="function").length,0);
 const statusUmum=()=>{const tersedia=hitungPenangan();return {status:tersedia===semuaOperasi?"siap":"sebagian",tersambung:tersedia===semuaOperasi&&semuaOperasi>0,jumlah_plugin:daftarPlugin.length,jumlah_operasi:semuaOperasi,operasi_terhubung:tersedia,penangan_tersedia:tersedia,pesan:tersedia===semuaOperasi?"Seluruh penghubung plugin tersedia.":"Gerbang aktif; sebagian penghubung layanan belum dipasang."};};
 return async function gerbangPlugin(request){
  const url=new URL(request.url);
  const dasar="/api/planetbintang/plugin";
  if(url.pathname!==dasar&&!url.pathname.startsWith(dasar+"/"))return json({pesan:"Rute tidak ditemukan."},404);
  const asalPermintaan=request.headers.get("origin");
  if(asalPermintaan&&asalPermintaan!==url.origin&&!asal.has(asalPermintaan))return json({pesan:"Asal permintaan ditolak."},403);
  if(url.pathname===dasar+"/status"&&request.method==="GET")return json(statusUmum());
  const bagian=url.pathname.slice(dasar.length+1).split("/").filter(Boolean);
  if((bagian.length!==2&&bagian.length!==3)||!NAMA.test(bagian[0]))return json({pesan:"Rute plugin tidak valid."},404);
  const [pluginId,operasi,suboperasi]=bagian;
  const target=daftarPlugin.find(p=>p.id===pluginId);
  if(!target||target.aktif===false)return json({pesan:"Plugin tidak terdaftar atau tidak aktif."},404);
  if(bagian.length===2&&operasi==="status"&&request.method==="GET"){
   const namaOperasi=(target.operasi||[]).map(x=>typeof x==="string"?x:x.nama);
   const tersedia=namaOperasi.filter(n=>typeof penangan[pluginId+":"+n]==="function").length;
   return json({status:tersedia===namaOperasi.length&&namaOperasi.length>0?"siap":"sebagian",tersambung:tersedia===namaOperasi.length&&namaOperasi.length>0,plugin:pluginId,jumlah_operasi:namaOperasi.length,operasi_terhubung:tersedia,penangan_tersedia:tersedia,pesan:tersedia===namaOperasi.length?"Seluruh operasi plugin tersedia.":"Penghubung operasi plugin belum lengkap."});
  }
  if(bagian.length!==2||!NAMA.test(operasi))return json({pesan:"Rute operasi tidak valid."},404);
  const definisi=(target.operasi||[]).find(x=>(typeof x==="string"?x:x.nama)===operasi);
  if(!definisi)return json({pesan:"Operasi tidak terdaftar."},404);
  const metode=tentukanMetode(definisi);
  if(!METODE.has(metode)||request.method!==metode)return json({pesan:"Metode tidak diizinkan.",metode_diizinkan:metode},405);
  let sesi;try{sesi=await autentikasi(request)}catch{return json({pesan:"Autentikasi gagal."},401)}
  if(!sesi)return json({pesan:"Sesi masuk diperlukan."},401);
  const izin=metode==="GET"?"baca":"kelola";
  let boleh=false;try{boleh=await otorisasi(sesi,{plugin:target,operasi,izin})}catch{}
  if(!boleh)return json({pesan:"Izin tidak mencukupi."},403);
  if(metode!=="GET"){let csrf=false;try{csrf=await verifikasiCsrf(request,sesi)}catch{}if(!csrf)return json({pesan:"Token keamanan permintaan tidak sah."},403);}
  let masukan={};
  try{if(metode==="GET"){for(const [k,v] of url.searchParams)masukan[k]=v;}else masukan=await bacaJson(request);}
  catch(e){return json({pesan:e.message||"Masukan tidak sah."},400);}
  const fungsi=penangan[pluginId+":"+operasi];
  if(typeof fungsi!=="function")return json({pesan:"Penghubung penyedia untuk operasi ini belum dipasang."},503);
  try{
   const hasil=await fungsi({request,sesi,masukan,plugin:target,operasi,metode});
   await catatAudit({pengguna:sesi.id||sesi.sub||"terautentikasi",plugin:pluginId,operasi,hasil:"berhasil"});
   return json({berhasil:true,data:hasil});
  }catch(e){
   try{await catatAudit({pengguna:sesi.id||sesi.sub||"terautentikasi",plugin:pluginId,operasi,hasil:"gagal"});}catch{}
   return json({pesan:e?.publicMessage||"Operasi plugin gagal diproses."},500);
  }
 };
}

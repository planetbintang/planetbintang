// PB INTI √: pelayan aset statis tanpa API atau integrasi luar.
const headerKeamanan={
 "X-Content-Type-Options":"nosniff",
 "Referrer-Policy":"no-referrer",
 "Permissions-Policy":"camera=(), microphone=(), geolocation=()",
 "X-Frame-Options":"DENY"
};
function tambahHeader(response){
 const headers=new Headers(response.headers);
 for(const [key,value] of Object.entries(headerKeamanan))headers.set(key,value);
 return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
}
function jenisBerkas(path){
 if(path.endsWith(".html"))return "text/html; charset=utf-8";
 if(path.endsWith(".css"))return "text/css; charset=utf-8";
 if(path.endsWith(".js"))return "text/javascript; charset=utf-8";
 if(path.endsWith(".json"))return "application/json; charset=utf-8";
 if(path.endsWith(".svg"))return "image/svg+xml";
 return "application/octet-stream";
}
function jalurAman(url){
 const path=decodeURIComponent(url.pathname);
 if(path.includes(".."))return null;
 if(path==="/")return "/index.html";
 return path;
}
async function layani(request,env){
 const url=new URL(request.url);
 if(request.method!=="GET"&&request.method!=="HEAD"){
  return new Response("Metode tidak diizinkan.",{status:405,headers:headerKeamanan});
 }
 const path=jalurAman(url);
 if(!path)return new Response("Jalur tidak sah.",{status:400,headers:headerKeamanan});
 const assetUrl=new URL(request.url);
 assetUrl.pathname=path;
 const assetRequest=new Request(assetUrl.toString(),request);
 if(!env.ASSETS)return new Response("Aset statis belum dihubungkan.",{status:503,headers:headerKeamanan});
 const response=await env.ASSETS.fetch(assetRequest);
 if(response.status===404)return tambahHeader(new Response("Berkas tidak ditemukan.",{status:404}));
 const headers=new Headers(response.headers);
 headers.set("Content-Type",headers.get("Content-Type")||jenisBerkas(path));
 headers.set("Cache-Control",path.endsWith(".html")?"no-cache":"public, max-age=3600");
 return tambahHeader(new Response(response.body,{status:response.status,headers}));
}
export default {
 async fetch(request,env){
  try{return await layani(request,env);}
  catch(error){return new Response("Kesalahan layanan lokal.",{status:500,headers:headerKeamanan});}
 }
};
// Tidak ada endpoint masuk server pada mode mandiri.
// Tidak ada token GitHub yang dibaca.
// Tidak ada API pihak ketiga yang dipanggil.
// Tidak ada bucket penyimpanan eksternal yang dipakai.
// Data pengguna tetap berada pada penyimpanan browser.
// Login lokal hanya mengunci antarmuka pada perangkat.
// Login lokal bukan pengamanan server atau enkripsi berkas.
// Berkas utama dimuat sebagai aset statis biasa.
// Gunakan HTTPS jika aplikasi diterbitkan melalui layanan hosting.
// Aplikasi dapat berjalan tanpa jaringan setelah aset dimuat.
// IndexedDB dikelola oleh pb_inti.js.
// Katalog visual diatur oleh pb_inti.css.
// Halaman masuk dan panel utama berada di index.html.
// Semua tindakan berkas dilakukan pada perangkat pengguna.
// Jangan menambahkan kredensial ke berkas sumber.
// Jangan mengaktifkan endpoint eksternal tanpa rancangan baru.
// Jangan menghapus direktori lama saat pemeliharaan.
// Pemeriksaan jalur mencegah segmen induk.
// Respons statis diberi header keamanan dasar.
// Mode ini tidak menyediakan sinkronisasi lintas perangkat.
// Mode ini tidak menyediakan akun banyak pengguna.
// Mode ini tidak menjanjikan ruang penyimpanan tanpa batas.
// Cadangkan data melalui menu sistem secara berkala.
// Pusat PB INTI √ PATTEREN √.

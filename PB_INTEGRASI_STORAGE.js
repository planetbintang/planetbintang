/* PB INTEGRASI STORAGE √ · SUMBER HTTPS, BERKAS, DAN DATA MASUKAN */
(()=> {
 "use strict";
 const kunci="pb_pencarian_storage_eksternal_v1";
 const ambil=id=>document.getElementById(id);
 const status=ambil("pbStorageStatus");
 const batas=2*1024*1024;
 const jumlahMaks=2000;
 let dataTersimpan=[];
 const lapor=pesan=>{if(status)status.textContent=pesan};
 function bentukBaris(teks){
  const hasil=[];let baris=[],nilai="",kutip=false;
  for(let i=0;i<teks.length;i++){
   const c=teks[i],n=teks[i+1];
   if(c==='"'&&kutip&&n==='"'){nilai+='"';i++}
   else if(c==='"'){kutip=!kutip}
   else if((c===","||c==="\n"||c==="\r")&&!kutip){
    if(c===","){baris.push(nilai);nilai=""}
    else{
     if(c==="\r"&&n==="\n")i++;
     baris.push(nilai);nilai="";
     if(baris.some(x=>x.trim()))hasil.push(baris);
     baris=[];
    }
   }else nilai+=c;
  }
  baris.push(nilai);if(baris.some(x=>x.trim()))hasil.push(baris);
  if(!hasil.length)return [];
  const kepala=hasil.shift().map(x=>x.trim().toLowerCase());
  return hasil.map(row=>Object.fromEntries(kepala.map((key,i)=>[key,row[i]||""])));
 }
 function daftarJSON(data){
  if(Array.isArray(data))return data;
  if(!data||typeof data!=="object")throw Error("Data JSON harus berupa daftar atau objek berisi daftar.");
  for(const k of ["items","data","results","repositori","records","hasil"]){
   if(Array.isArray(data[k]))return data[k];
  }
  throw Error("Daftar data tidak ditemukan. Gunakan items, data, results, repositori, records, atau hasil.");
 }
 function baca(teks,nama){
  if(teks.length>batas)throw Error("Ukuran masukan melebihi batas 2 MB.");
  const ekstensi=(nama||"").toLowerCase();
  if(ekstensi.endsWith(".csv")||teks.trimStart().startsWith("nama,url,"))return bentukBaris(teks);
  if(ekstensi.endsWith(".jsonl")||ekstensi.endsWith(".ndjson")){
   return teks.split(/\r?\n/).filter(x=>x.trim()).map(x=>JSON.parse(x));
  }
  return daftarJSON(JSON.parse(teks));
 }
 function rapikan(daftar,label){
  return daftar.slice(0,jumlahMaks).map((baris,i)=>{
   if(!baris||typeof baris!=="object")return null;
   const nama=baris.nama||baris.name||baris.judul||baris.title||"Data "+(i+1);
   const url=baris.url||baris.tautan||baris.link||baris.alamat;
   if(typeof url!=="string"||!/^https:\/\//i.test(url.trim()))return null;
   let alamat;
   try{alamat=new URL(url.trim());if(alamat.username||alamat.password)return null}catch{return null}
   return {
    nama:String(nama).slice(0,240),url:alamat.href,
    deskripsi:String(baris.deskripsi||baris.description||baris.keterangan||"").slice(0,1200),
    kategori:String(baris.kategori||baris.category||"eksternal").slice(0,80),
    repositori:String(baris.repositori||"").slice(0,240),
    labelSumber:label||"Storage eksternal PB"
   };
  }).filter(Boolean);
 }
 function simpan(daftar){
  const gabung=new Map();
  [...dataTersimpan,...daftar].forEach(item=>gabung.set(item.url,item));
  const hasil=[...gabung.values()].slice(-jumlahMaks);
  const isi=JSON.stringify(hasil);
  if(isi.length>batas)throw Error("Data terlalu besar untuk penyimpanan lokal 2 MB.");
  localStorage.setItem(kunci,isi);dataTersimpan=hasil;
  window.PB_PENCARIAN_TAMBAH_SUMBER?.(dataTersimpan);
  lapor("Berhasil menyimpan "+daftar.length+" data baru. Total data eksternal lokal: "+dataTersimpan.length+".");
 }
 async function imporTeks(teks,nama,label){
  const data=baca(teks,nama),bersih=rapikan(data,label);
  if(!bersih.length)throw Error("Tidak ada baris valid. Setiap baris wajib memiliki URL HTTPS.");
  simpan(bersih);
 }
 async function hubungkan(){
  const kolom=ambil("pbStorageUrl"),alamat=kolom?.value.trim();
  if(!alamat)return lapor("Masukkan alamat sumber HTTPS JSON terlebih dahulu.");
  let url;
  try{url=new URL(alamat);if(url.protocol!=="https:"||url.username||url.password)throw Error()}catch{return lapor("Alamat tidak sah. Gunakan URL HTTPS publik tanpa nama pengguna atau kata sandi.")}
  lapor("Mengambil data dari sumber eksternal...");
  try{
   const jawab=await fetch(url.href,{method:"GET",headers:{Accept:"application/json,text/csv"},credentials:"omit",cache:"no-store"});
   if(!jawab.ok)throw Error("Server menjawab HTTP "+jawab.status+".");
   const teks=await jawab.text();
   const tipe=jawab.headers.get("content-type")||"";
   const namaData=tipe.toLowerCase().includes("csv")?"sumber.csv":url.pathname;
   await imporTeks(teks,namaData,"Sumber HTTPS: "+url.hostname);
  }catch(error){lapor("Gagal mengambil sumber. Periksa CORS, URL, dan izin publik. "+error.message)}
 }
 async function imporBerkas(event){
  const file=event.target.files?.[0];if(!file)return;
  try{await imporTeks(await file.text(),file.name,"Berkas: "+file.name)}
  catch(error){lapor("Impor gagal: "+error.message)}
  finally{event.target.value=""}
 }
 async function imporTempel(){
  const teks=ambil("pbStoragePaste")?.value||"";
  if(!teks.trim())return lapor("Tempel data JSON atau CSV terlebih dahulu.");
  try{await imporTeks(teks,"masukan.json","Data masukan pengguna");ambil("pbStoragePaste").value=""}
  catch(error){lapor("Impor gagal: "+error.message)}
 }
 function muat(){
  try{
   const isi=localStorage.getItem(kunci);
   dataTersimpan=isi?rapikan(JSON.parse(isi),"Storage PB"):[];
   window.PB_PENCARIAN_TAMBAH_SUMBER?.(dataTersimpan);
   lapor("Storage lokal aktif. "+dataTersimpan.length+" data eksternal tersedia pada perangkat ini.");
  }catch(error){lapor("Tidak dapat membaca penyimpanan lokal: "+error.message)}
 }
 function hapus(){
  if(!confirm("Hapus seluruh data eksternal PB yang tersimpan pada perangkat ini?"))return;
  localStorage.removeItem(kunci);dataTersimpan=[];
  lapor("Data eksternal lokal telah dihapus. Indeks bawaan PB tetap dipertahankan.");
  location.reload();
 }
 ambil("pbStorageAmbil")?.addEventListener("click",hubungkan);
 ambil("pbStorageFile")?.addEventListener("change",imporBerkas);
 ambil("pbStorageImpor")?.addEventListener("click",imporTempel);
 ambil("pbStorageSegarkan")?.addEventListener("click",muat);
 ambil("pbStorageHapus")?.addEventListener("click",hapus);
 muat();
 window.PB_STORAGE_EKSTERNAL={muat,imporTeks,versi:"1.0.0",jumlah:()=>dataTersimpan.length};
})();
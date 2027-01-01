/* INTEGRASI MESIN AKTIVITAS 140 BERKAS ATURAN PLANETBINTANG */
"use strict";
(()=>{
const kelompok=["tempat","ruangan","halaman","aktivitas","sentuhan","waktu","pemantauan","pelacakan","berkas","penyimpanan","integrasi","keamanan","transport","analitik"];
const nama={"tempat":["lokasi","alamat","batas","koordinat","wilayah","hierarki","identitas","daftar","status","akses"],"ruangan":["ruang_utama","ruang_induk","ruang_anak","kapasitas","pembagian","susunan","perpindahan","akses","status","riwayat"],"halaman":["alamat","jalur","muatan","tampilan","navigasi","kunjungan","sesi","status","versi","riwayat"],"aktivitas":["buka","baca","tulis","ubah","simpan","hapus","pindah","geser","sentuh","tekan"],"sentuhan":["satu_sentuh","dua_sentuh","multi_sentuh","sentuh_berjangka","tekan_berjangka","ketukan","tekanan","pelepasan","arah","jarak"],"waktu":["waktu_mulai","waktu_selesai","durasi","ambang","batas","urutan","jam","kalender","indeks","rekaman"],"pemantauan":["ringkasan","grafik","statistik","indikator","peristiwa","frekuensi","latensi","kapasitas","perangkat","laporan"],"pelacakan":["jejak","riwayat","indeks","urutan","asal","tujuan","perubahan","transaksi","perbandingan","ekspor"],"berkas":["pembukaan","pembacaan","penulisan","perubahan","penyimpanan","penghapusan","pemindahan","metadata","versi","integritas"],"penyimpanan":["lokal","sesi","kuota","ruang","indeks","arsip","pemulihan","ekspor","impor","retensi"],"integrasi":["kernel","antarmuka","backend","frontend","peristiwa","api","kertas","io","peramban","perangkat"],"keamanan":["izin","validasi","sanitasi","identitas","privasi","retensi","integritas","akses","jejak","perlindungan"],"transport":["seret","lepas","geser","arah","kecepatan","jarak","perpindahan","tujuan","awal","akhir"],"analitik":["hitungan","rasio","tren","distribusi","frekuensi","durasi","perbandingan","agregasi","ringkasan","peringatan"]};
const ekstensi=["aeea","ae","ea","ieje","nz"];
const dasar="sistem_aktivitas/";
const daftar=[];
for(const k of kelompok) for(let i=0;i<nama[k].length;i++) daftar.push({kelompok:k,nama:nama[k][i],jalur:dasar+k+"/"+nama[k][i]+"."+ekstensi[i%5],ekstensi:"."+ekstensi[i%5]});
const cache=new Map();
const status={jumlah:daftar.length,terbaca:0,gagal:0,aturan:0,terakhir:null};
const aksiSah=new Set(["buka","baca","tulis","ubah","simpan","hapus","pindah","geser","sentuh","tekan","satu_sentuh","dua_sentuh","sentuh_berjangka","tekan_berjangka"]);
const bersih=v=>String(v??"").replace(/[\r\n|]/g," ").slice(0,500);
function uraikan(teks,berkas){
 const baris=String(teks).split(/\r?\n/).filter(Boolean);
 if(baris.length<150) throw Error("Berkas aturan kurang dari 150 baris: "+berkas.jalur);
 const kepala={},aturan=[];
 for(const barisTeks of baris){
  const bagian=barisTeks.split("|");
  if(bagian[0]==="aturan") aturan.push({nomor:bagian[1],kelompok:bagian[2],komponen:bagian[3],aksi:bagian[4],sasaran:bagian[5],syarat:bagian[6],hasil:bagian[7],urutan:bagian[8],waktu:bagian[9],indeks:bagian[10],jejak:bagian[11]});
  else if(bagian.length>1) kepala[bagian[0]]=bagian.slice(1).join("|");
 }
 if(aturan.length!==140) throw Error("Jumlah aturan tidak sah: "+berkas.jalur);
 return {berkas,kepala,aturan,baris:baris.length,terbaca:new Date().toISOString()};
}
async function muatSatu(b){
 if(cache.has(b.jalur)) return cache.get(b.jalur);
 try{
  const r=await fetch(b.jalur,{cache:"force-cache"});
  if(!r.ok) throw Error("HTTP "+r.status);
  const hasil=uraikan(await r.text(),b);
  cache.set(b.jalur,hasil);status.terbaca++;status.aturan+=hasil.aturan.length;status.terakhir=b.jalur;
  return hasil;
 }catch(e){status.gagal++;return {berkas:b,gagal:true,pesan:e.message,aturan:[],baris:0};}
}
async function muatKelompok(k){
 if(!kelompok.includes(k)) throw Error("Kelompok tidak dikenal.");
 const hasil=await Promise.all(daftar.filter(x=>x.kelompok===k).map(muatSatu));
 return {kelompok:k,berkas:hasil.length,berhasil:hasil.filter(x=>!x.gagal).length,gagal:hasil.filter(x=>x.gagal).length,aturan:hasil.reduce((n,x)=>n+x.aturan.length,0)};
}
async function muatSemua(){
 const hasil=[];
 for(let awal=0;awal<daftar.length;awal+=10) hasil.push(...await Promise.all(daftar.slice(awal,awal+10).map(muatSatu)));
 return {jumlah:hasil.length,berhasil:hasil.filter(x=>!x.gagal).length,gagal:hasil.filter(x=>x.gagal).length,aturan:hasil.reduce((n,x)=>n+x.aturan.length,0),status:{...status}};
}
function aturanUntuk(aksi,k=null){
 if(!aksiSah.has(aksi)) throw Error("Jenis aktivitas tidak dikenal: "+aksi);
 return [...cache.values()].flatMap(x=>x.aturan).filter(x=>x.aksi===aksi&&(!k||x.kelompok===k));
}
function catat(aksi,data={}){
 if(!aksiSah.has(aksi)) throw Error("Aktivitas tidak diizinkan.");
 const mesin=window.MesinAktivitas;
 if(!mesin||typeof mesin.catat!=="function") throw Error("Mesin aktivitas utama belum aktif.");
 const aturan=aturanUntuk(aksi,"aktivitas")[0]||null;
 const isi={...data,aksi,sumber:"integrasi_140_berkas",waktu:new Date().toISOString()};
 const rincian=[isi.detail||isi.sasaran||"",aturan?"aturan:"+aturan.komponen+":"+aturan.nomor:"aturan:menunggu_pemuatan"].filter(Boolean).join(" | ");
 const hasil=mesin.catat(aksi,{...isi,hasil:aturan?aturan.hasil:"tercatat_tanpa_aturan",detail:bersih(rincian)});
 window.dispatchEvent(new CustomEvent("planetbintang:aktivitas_terpadu",{detail:hasil}));
 return hasil;
}
function sambungkan(){
 const petakan={click:"tekan",dblclick:"dua_sentuh",submit:"simpan",change:"ubah",input:"tulis",dragstart:"pindah",drop:"pindah"};
 Object.entries(petakan).forEach(([namaPeristiwa,aksi])=>document.addEventListener(namaPeristiwa,e=>{
  const el=e.target?.closest?.("[data-aktivitas-terpadu]");
  if(!el)return;
  const pilihan=el.dataset.aktivitasTerpadu;
  const tindakan=aksiSah.has(pilihan)?pilihan:aksi;
  try{catat(tindakan,{sumber:"atribut_data",detail:el.id||namaPeristiwa});}catch{}
 },true));
 let ketukanTerakhir=0;
 document.addEventListener("pointerup",e=>{
  const sekarang=performance.now();
  if(sekarang-ketukanTerakhir<=360){try{catat("dua_sentuh",{sumber:e.pointerType||"pointer",hasil:"dua sentuhan berurutan"});}catch{}}
  ketukanTerakhir=sekarang;
 },true);
 document.addEventListener("click",e=>{
  const el=e.target?.closest?.("button,a,[role=button],[data-aktivitas-terpadu]");
  if(!el)return;
  const label=(el.getAttribute("aria-label")||el.textContent||"").toLowerCase();
  if(el.hasAttribute("data-aktivitas-terpadu"))return;
  if(!label.includes("hapus")&&!label.includes("delete"))return;
  try{catat("hapus",{sumber:"klasifikasi_tindakan",detail:label.slice(0,120)});}catch{}
 },false);
 document.addEventListener("focusin",e=>{if(e.target.matches("a,[role=link]"))try{catat("buka",{sumber:"fokus_tautan",detail:e.target.href||e.target.textContent});}catch{}},true);
 document.addEventListener("copy",()=>{try{catat("baca",{sumber:"salin_teks"});}catch{}},true);
 document.addEventListener("beforeinput",e=>{if(e.target.matches("input,textarea,[contenteditable=true]"))try{catat("tulis",{sumber:"sebelum_input",detail:e.target.id||"isi"});}catch{}},true);
 window.addEventListener("pageshow",()=>{try{catat("buka",{sumber:"halaman_dimuat",detail:location.pathname});}catch{}});
 window.addEventListener("planetbintang:kertas",e=>{if(e.detail?.aksi)status.terakhir="kertas:"+e.detail.aksi;});
}
function statusMesin(){return {...status,berkas:daftar.length,kelompok:[...kelompok],tersedia:cache.size,aturanTersedia:status.aturan};}
function cariBerkas(k){return daftar.filter(x=>!k||x.kelompok===k).map(x=>({...x,terbaca:cache.has(x.jalur)}));}
window.MesinAktivitasTerpadu=Object.freeze({daftarBerkas:cariBerkas,muatBerkas:async jalur=>{const b=daftar.find(x=>x.jalur===jalur);if(!b)throw Error("Berkas aturan tidak ditemukan.");return muatSatu(b);},muatKelompok,muatSemua,aturanUntuk,catat,status:statusMesin,kelompok:()=>[...kelompok],jenisAktivitas:()=>[...aksiSah]});
const tombolMuat=document.getElementById("muatAturanAktivitas");
if(tombolMuat) tombolMuat.addEventListener("click",async()=>{
 tombolMuat.disabled=true;
 tombolMuat.textContent="MEMUAT BERKAS ATURAN…";
 try{
  const hasil=await muatSemua();
  tombolMuat.textContent="ATURAN DIMUAT "+hasil.berhasil+"/140";
  const el=document.getElementById("statusMesinAktivitas");
  if(el)el.textContent="ATURAN "+hasil.berhasil+"/140 · "+hasil.aturan+" KAIDAH";
  window.dispatchEvent(new CustomEvent("planetbintang:semua_aturan_siap",{detail:hasil}));
 }catch(e){tombolMuat.textContent="MUAT ULANG ATURAN";tombolMuat.disabled=false;}
});
sambungkan();
Promise.all(["tempat","ruangan","halaman","aktivitas"].map(muatKelompok)).then(r=>{
 const berhasil=r.reduce((n,x)=>n+x.berhasil,0);
 const el=document.getElementById("statusMesinAktivitas");
 if(el)el.textContent="ATURAN AKTIF "+berhasil+"/40 · 140 BERKAS TERSEDIA";
 window.dispatchEvent(new CustomEvent("planetbintang:aturan_siap",{detail:r}));
});
})();

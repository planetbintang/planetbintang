"use strict";
const DATA_MENU={
PBPRODUKSI:["Perencanaan Produksi","Target Produksi","Jadwal Produksi","Pelaksanaan Produksi","Alur Produksi","Kapasitas Produksi","Laporan Produksi"],
PBPENGEMBANGAN:["Riset Produk","Pengembangan Konsep","Prototipe Produk","Pengembangan Modul","Pengembangan Teknologi","Dokumentasi Pengembangan"],
PBPERANCANGAN:["Rancangan Produk","Rancangan Industri","Rancangan Perangkat","Rancangan Antarmuka","Rancangan Sistem","Spesifikasi Teknis"],
PBMANUFAKTUR:["Persiapan Bahan","Pengolahan Bahan","Pembuatan Komponen","Perakitan Produk","Penyelesaian Produk","Catatan Manufaktur"],
PBPERANGKAT:["Perangkat Keras","Perangkat Lunak","Perangkat Terpadu","Komponen Perangkat","Pengujian Perangkat","Dokumentasi Perangkat"],
PBSISTEM:["Sistem Inti","Arsitektur Sistem","Modul Sistem","Integrasi Sistem","Konfigurasi Sistem","Dokumentasi Sistem"],
PBAPLIKASI:["Aplikasi Web","Aplikasi Seluler","Aplikasi Desktop","Aplikasi Sistem","Modul Aplikasi","Rilis Aplikasi"],
PBWEBSITE:["Website Perusahaan","Website Produk","Website Layanan","Halaman Produksi","Komponen Website","Publikasi Website"],
PBMEDIA:["Produksi Foto","Produksi Video","Produksi Audio","Produksi Animasi","Produksi Grafis","Arsip Media"],
PBKONTEN:["Riset Konten","Penulisan Konten","Penyuntingan Konten","Produksi Artikel","Produksi Dokumentasi","Penerbitan Konten"],
PBKOMPONEN:["Komponen Inti","Komponen Elektronik","Komponen Mekanik","Komponen Digital","Modul Komponen","Katalog Komponen"],
PBINTEGRASI:["Integrasi Modul","Integrasi Perangkat","Integrasi Aplikasi","Integrasi Data","Integrasi Layanan","Validasi Integrasi"],
PBPENGUJIAN:["Rencana Pengujian","Pengujian Fungsi","Pengujian Kinerja","Pengujian Keamanan","Pengujian Kompatibilitas","Hasil Pengujian"],
PBKUALITAS:["Standar Kualitas","Pemeriksaan Bahan","Pemeriksaan Proses","Pemeriksaan Produk","Audit Kualitas","Laporan Kualitas"],
PBKEMASAN:["Rancangan Kemasan","Bahan Kemasan","Produksi Kemasan","Pelabelan Produk","Dokumentasi Kemasan","Standar Pengemasan"],
PBPEMASARAN:["Strategi Pemasaran","Katalog Produk","Materi Promosi","Kampanye Produk","Analisis Pasar","Laporan Pemasaran"],
PBDISTRIBUSI:["Perencanaan Distribusi","Persediaan Produk","Pengiriman Produk","Penyaluran Produk","Pelacakan Distribusi","Laporan Distribusi"],
PBLAYANAN:["Layanan Produk","Dukungan Teknis","Layanan Pelanggan","Pemeliharaan Produk","Penanganan Permintaan","Evaluasi Layanan"],
PBRISET:["Riset Dasar","Riset Terapan","Studi Teknologi","Eksperimen Produk","Analisis Riset","Publikasi Riset"],
PBMANAJEMEN:["Manajemen Produksi","Manajemen Proyek","Manajemen Sumber Daya","Manajemen Biaya","Manajemen Risiko","Laporan Manajemen"],
};
const SUBMENU_MENU={
PBSISTEMOPERASI:{
"PUSAT SISTEM OPERASI":["Beranda Sistem Operasi","Pengenalan Sistem","Riwayat Versi","Peta Ekosistem"],
"ARSITEKTUR SISTEM":["Arsitektur Inti","Kernel Utama","Layanan Sistem","Proses Sistem","Manajemen Memori","Antarmuka Sistem"],
"PENGELOLAAN SISTEM":["Pengaturan Sistem","Konfigurasi Sistem","Manajemen Pengguna","Manajemen Proses","Manajemen Berkas","Pemulihan Sistem"],
"KEAMANAN SISTEM":["Keamanan Sistem","Autentikasi","Otorisasi","Hak Akses","Firewall","Audit Keamanan"],
"PERANGKAT DAN DRIVER":["Pusat Perangkat","Katalog Driver","Driver Tampilan","Driver Audio","Driver Jaringan","Pembaruan Driver"],
"PENYIMPANAN SISTEM":["FileManajer PB","Penyimpanan Lokal","Penyimpanan Awan","Basis Data","Cadangan Data","Sinkronisasi Data"],
"JARINGAN SISTEM":["Pengaturan Jaringan","Protokol PB","Koneksi Internet","DNS dan Domain","Layanan Jaringan","Pemantauan Jaringan"],
"PENGEMBANGAN SISTEM":["Modul Sistem","Komponen Sistem","API Sistem","Integrasi Eksternal","Lingkungan Pengembangan","Dokumentasi Pengembang"],
"PEMANTAUAN SISTEM":["Papan Kendali","Status Sistem","Log Aktivitas","Analitik Sistem","Diagnostik","Laporan Kinerja"],
"DOKUMENTASI SISTEM":["Panduan Pengguna","Panduan Administrator","Referensi Perintah","Catatan Versi","Pertanyaan Umum","Pusat Bantuan"]
}
};
const slugFolder=teks=>teks.toUpperCase().replace(/[^A-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"BAGIAN";
const buatTautan=(nama,kategori,induk)=>{const a=document.createElement("a");const dasar="PB_PRODUKSI/"+kategori+"/PB_"+kategori+".html";a.href=dasar+"#"+(induk?slugFolder(kategori)+"_"+slugFolder(nama):slugFolder(nama));a.textContent="|√ "+nama;a.setAttribute("aria-label",nama+" pada "+kategori);return a};
function daftarSubSubMenu(nama,item){
 const khusus=SUBMENU_MENU[nama]&&SUBMENU_MENU[nama][item];
 if(khusus)return khusus;
 return ["Pusat "+item,"Informasi "+item,"Panduan "+item,"Pengaturan "+item,"Dokumentasi "+item,"Bantuan "+item];
}
function bangunBagianHierarki(item,nama,kelas){
 const bagian=document.createElement("section");bagian.className=kelas;bagian.id=slugFolder(nama)+"_"+slugFolder(item);
 const judul=document.createElement("h3");judul.textContent=item;bagian.append(judul);
 const daftarAnak=document.createElement("div");daftarAnak.className="daftar-submenu";
 daftarSubSubMenu(nama,item).forEach(sub=>daftarAnak.append(buatTautan(sub,nama,item)));
 bagian.append(daftarAnak);return bagian;
}
function bangunMenuAtas(){
 document.querySelectorAll(".kelompok-menu[data-menu]").forEach(wadah=>{
  const nama=wadah.dataset.menu;const daftar=DATA_MENU[nama]||[];const tombol=document.createElement("button");
  tombol.className="pemicu-menu";tombol.type="button";tombol.setAttribute("aria-expanded","false");
  tombol.textContent=(nama==="PEBA"?"|√| ":"|√ ")+nama+"  ⌄";
  const panel=document.createElement("div");panel.className="panel-menu";panel.setAttribute("aria-label","Submenu "+nama);
  daftar.forEach(item=>panel.append(bangunBagianHierarki(item,nama,"kelompok-submenu")));
  tombol.addEventListener("click",()=>{const buka=wadah.classList.toggle("terbuka");tombol.setAttribute("aria-expanded",String(buka));document.querySelectorAll(".kelompok-menu").forEach(lain=>{if(lain!==wadah){lain.classList.remove("terbuka");const b=lain.querySelector("button");if(b)b.setAttribute("aria-expanded","false")}})});
  wadah.append(tombol,panel);
 });
}
function bangunMenuKaki(){
 document.querySelectorAll(".kelompok-kaki[data-menu]").forEach(wadah=>{
  const nama=wadah.dataset.menu;const daftar=DATA_MENU[nama]||[];const tombol=document.createElement("button");
  tombol.className="pemicu-kaki";tombol.type="button";tombol.textContent="|√ "+nama;
  tombol.setAttribute("aria-expanded","true");
  const panel=document.createElement("div");panel.className="tautan-kaki";
  daftar.forEach(item=>panel.append(bangunBagianHierarki(item,nama,"kelompok-kaki-item")));
  tombol.addEventListener("click",()=>{const tutup=panel.hidden=!panel.hidden;tombol.setAttribute("aria-expanded",String(!tutup))});
  wadah.append(tombol,panel);
 });
}
function kendaliSeluler(){
 const tombol=document.getElementById("bukaNavigasi");const navigasi=document.getElementById("navigasiAtas");
 tombol.addEventListener("click",()=>{const buka=navigasi.classList.toggle("tampil");tombol.setAttribute("aria-expanded",String(buka))});
 document.addEventListener("click",event=>{if(!event.target.closest(".kelompok-menu"))document.querySelectorAll(".kelompok-menu.terbuka").forEach(el=>{el.classList.remove("terbuka");const b=el.querySelector("button");if(b)b.setAttribute("aria-expanded","false")})});
 document.addEventListener("keydown",event=>{if(event.key==="Escape"){document.querySelectorAll(".kelompok-menu.terbuka").forEach(el=>el.classList.remove("terbuka"));navigasi.classList.remove("tampil");tombol.setAttribute("aria-expanded","false")}});
}
function isiTahun(){const el=document.getElementById("tahun");if(el)el.textContent=String(new Date().getFullYear())}
function mulaiNavigasi(){bangunMenuAtas();bangunMenuKaki();kendaliSeluler();isiTahun()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mulaiNavigasi);else mulaiNavigasi();

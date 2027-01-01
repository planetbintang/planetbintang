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
PBMANAJEMEN:["Manajemen Produksi","Manajemen Proyek","Manajemen Sumber Daya","Manajemen Biaya","Manajemen Risiko","Laporan Manajemen"]
};
const SUBMENU_MENU={
PBSISTEM:{
"Sistem Inti":["Pusat Sistem Operasi","Sistem Operasi","Arsitektur Inti","Kernel Utama","Layanan Sistem","Proses Sistem"],
"Arsitektur Sistem":["Arsitektur Inti","Kernel Utama","Layanan Sistem","Proses Sistem","Manajemen Memori","Antarmuka Sistem"],
"Modul Sistem":["Modul Inti","Modul Pengguna","Modul Keamanan","Modul Jaringan","Modul Penyimpanan","Dokumentasi Modul"],
"Integrasi Sistem":["Integrasi Modul","Integrasi Perangkat","Integrasi Data","Protokol PB","API Sistem","Validasi Integrasi"],
"Konfigurasi Sistem":["Pengaturan Sistem","Konfigurasi Pengguna","Manajemen Proses","Manajemen Berkas","Pemulihan Sistem","Cadangan Konfigurasi"],
"Dokumentasi Sistem":["Panduan Pengguna","Panduan Administrator","Referensi Perintah","Catatan Versi","Pertanyaan Umum","Pusat Bantuan"]
}
};
const slugFolder=teks=>teks.toUpperCase().replace(/[^A-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"BAGIAN";
function alamatKategori(kategori,nama){return "PB_PRODUKSI/"+kategori+"/PB_"+kategori+".html#"+slugFolder(kategori)+"_"+slugFolder(nama)}
function tombolBuka(teks,kelas){const tombol=document.createElement("button");tombol.type="button";tombol.className=kelas;tombol.textContent=teks+"  +";tombol.setAttribute("aria-expanded","false");return tombol}
function buatTautan(teks,kategori,item){const tautan=document.createElement("a");tautan.href=alamatKategori(kategori,item);tautan.textContent="|√ "+teks;tautan.setAttribute("aria-label",teks+" pada "+kategori);return tautan}
function daftarSubSubMenu(kategori,item){return (SUBMENU_MENU[kategori]&&SUBMENU_MENU[kategori][item])||["Pusat "+item,"Informasi "+item,"Panduan "+item,"Pengaturan "+item,"Dokumentasi "+item,"Bantuan "+item]}
function bangunSubmenu(kategori,item,kelas){
 const bagian=document.createElement("section");bagian.className=kelas;
 const tombol=tombolBuka(item,"pemicu-submenu");const panel=document.createElement("div");panel.className="panel-subsubmenu";panel.hidden=true;
 const tautan=document.createElement("a");tautan.href=alamatKategori(kategori,item);tautan.className="tautan-induk-submenu";tautan.textContent="Buka halaman "+item;panel.append(tautan);
 const daftar=document.createElement("div");daftar.className="daftar-subsubmenu";
 daftarSubSubMenu(kategori,item).forEach(sub=>{const a=document.createElement("a");a.href=alamatKategori(kategori,item);a.textContent="|√ "+sub;daftar.append(a)});
 panel.append(daftar);
 tombol.addEventListener("click",()=>{panel.hidden=!panel.hidden;const buka=!panel.hidden;tombol.setAttribute("aria-expanded",String(buka));tombol.textContent=item+(buka?"  −":"  +")});
 bagian.append(tombol,panel);return bagian;
}
function bangunKelompokMenu(wadah,jenis){
 const kategori=wadah.dataset.menu;const daftar=DATA_MENU[kategori]||[];
 const tombol=tombolBuka("|√ "+kategori,jenis==="atas"?"pemicu-menu":"pemicu-kaki");
 const panel=document.createElement("div");panel.className=jenis==="atas"?"panel-menu":"tautan-kaki";panel.hidden=true;
 panel.setAttribute("aria-label","Daftar submenu "+kategori);
 daftar.forEach(item=>panel.append(bangunSubmenu(kategori,item,jenis==="atas"?"kelompok-submenu":"kelompok-kaki-item")));
 tombol.addEventListener("click",()=>{panel.hidden=!panel.hidden;const buka=!panel.hidden;tombol.setAttribute("aria-expanded",String(buka));tombol.textContent="|√ "+kategori+(buka?"  −":"  +")});
 wadah.append(tombol,panel);
}
function bangunMenuAtas(){document.querySelectorAll(".kelompok-menu[data-menu]").forEach(w=>bangunKelompokMenu(w,"atas"))}
function bangunMenuKaki(){document.querySelectorAll(".kelompok-kaki[data-menu]").forEach(w=>bangunKelompokMenu(w,"kaki"))}
function kendaliSeluler(){
 const tombol=document.getElementById("bukaNavigasi"),navigasi=document.getElementById("navigasiAtas");
 if(tombol&&navigasi)tombol.addEventListener("click",()=>{const buka=navigasi.classList.toggle("tampil");tombol.setAttribute("aria-expanded",String(buka))});
 document.addEventListener("keydown",event=>{if(event.key==="Escape"){document.querySelectorAll(".panel-menu,.tautan-kaki,.panel-subsubmenu").forEach(p=>p.hidden=true);document.querySelectorAll(".pemicu-menu,.pemicu-kaki,.pemicu-submenu").forEach(b=>{b.setAttribute("aria-expanded","false");if(b.classList.contains("pemicu-menu")||b.classList.contains("pemicu-kaki"))b.textContent=b.textContent.replace(/  [−+]/,"  +")})}});
}
function isiTahun(){const el=document.getElementById("tahun");if(el)el.textContent=String(new Date().getFullYear())}
function mulaiNavigasi(){bangunMenuAtas();bangunMenuKaki();kendaliSeluler();isiTahun()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mulaiNavigasi);else mulaiNavigasi();

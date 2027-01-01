"use strict";
const DATA_MENU={
PBPROTOKOL:["Pusat Protokol PB","Skema alamat pb://","Terminal Utama PB","Dokumentasi Protokol","Layanan dan Integrasi"],
PEBA:["Tentang PEBA","Pusat Informasi","Profil dan Sejarah","Visi dan Misi","Struktur Organisasi","Program Utama","Publikasi","Dokumentasi","Kemitraan","Pusat Bantuan","Kontak PEBA","Pembaruan"],
PBPRODUK:["Katalog Produk","Produk Digital","Produk Perangkat","Produk Perangkat Lunak","Produk Perangkat Keras","Produk Unggulan","Produk Terbaru","Paket Produk","Perbandingan Produk","Panduan Produk","Dukungan Produk","Pembaruan Produk"],
PBFITUR:["Semua Fitur","Fitur Utama","Fitur Keamanan","Fitur Pengguna","Fitur Pengelolaan","Fitur Otomatisasi","Fitur Integrasi","Fitur Pencarian","Fitur Analitik","Fitur Aksesibilitas","Panduan Fitur","Permintaan Fitur"],
PBHOSTING:["Paket Hosting","Hosting Web","Hosting Aplikasi","Hosting Statis","Hosting Dinamis","Pusat Server","Penyimpanan","Basis Data","Keamanan Server","Pemantauan","Migrasi Hosting","Panduan Hosting"],
PBDOMAIN:["Cari Domain","Domain Utama","Domain Indonesia","Domain Internasional","Subdomain","DNS dan Nameserver","Pengelolaan DNS","Sertifikat HTTPS","Domain Khusus","Perpanjangan Domain","Panduan Domain","Bantuan Domain"],
PBLISENSI:["Katalog Lisensi","Lisensi Perangkat Lunak","Lisensi Media","Lisensi Desain","Lisensi Penggunaan","Hak Cipta","Ketentuan Penggunaan","Lisensi Terbuka","Lisensi Komersial","Kebijakan Atribusi","Pendaftaran Lisensi","Pusat Bantuan"],
PBELANJAMEDIA:["Toko Media","Katalog Media","Foto dan Gambar","Video dan Animasi","Audio dan Suara","Desain Grafis","Templat Digital","Aset Kreatif","Paket Media","Lisensi Media","Pesanan Media","Bantuan Belanja"],
PBPERUSAHAAN:["Profil Perusahaan","Tentang Kami","Visi dan Misi","Kepemimpinan","Struktur Perusahaan","Bidang Usaha","Unit dan Divisi","Mitra Perusahaan","Karier","Berita Perusahaan","Dokumen Perusahaan","Hubungi Perusahaan"],
PBLAYANAN:["Semua Layanan","Layanan Digital","Layanan Teknologi","Layanan Desain","Layanan Media","Layanan Konsultasi","Layanan Pengembangan","Layanan Integrasi","Pusat Bantuan","Status Layanan","Permintaan Layanan","Kontak Layanan"],
PBAI:["Pusat AI","Asisten Digital","Model AI","Mesin Penalaran","Otomatisasi AI","Pengolahan Bahasa","Visi Komputer","Pencarian Cerdas"],
PBWEB:["Portal Web","Website Perusahaan","Website Produk","Website Layanan","Website Informasi","Pengembangan Web","Komponen Web","Dokumentasi Web"],
PBAPLIAKSI:["Katalog Aplikasi","Aplikasi Web","Aplikasi Seluler","Aplikasi Desktop","Aplikasi Sistem","Aplikasi Produktivitas","Aplikasi Pengembang","Pusat Unduhan"],
PBDESAIN:["Studio Desain","Desain Antarmuka","Desain Pengalaman","Desain Identitas","Desain Grafis","Desain Produk","Sistem Desain","Panduan Visual"],
PBKURS:["Kurs Mata Uang","Kalkulator Kurs","Nilai Tukar","Riwayat Kurs","Konversi Mata Uang","Data Referensi","Panduan Kurs","Pusat Informasi"],
PBBI:["Bahasa Indonesia","Kamus Bahasa","Ejaan dan Istilah","Penerjemahan","Tata Bahasa","Dokumen Bahasa","Literasi Digital","Pusat Referensi"],
PBPERURI:["Informasi Peruri","Layanan Digital","Dokumen Resmi","Verifikasi Dokumen","Sertifikasi","Informasi Publik","Panduan Layanan","Pusat Bantuan"],
PBINDONESIA:["Tentang Indonesia","Wilayah Indonesia","Budaya Indonesia","Bahasa Indonesia","Ekonomi Indonesia","Pendidikan","Teknologi Nasional","Informasi Publik"],
PBPERUSAHAAN:["Profil Perusahaan","Tentang Perusahaan","Visi dan Misi","Struktur Organisasi","Bidang Usaha","Unit Perusahaan","Mitra dan Partner","Karier"],
PBLAYANAN:["Daftar Layanan","Layanan Pelanggan","Layanan Teknis","Layanan Digital","Permintaan Layanan","Status Layanan","Pusat Bantuan","Pertanyaan Umum"],
PBKONTAK:["Kontak Utama","Alamat Perusahaan","Email Resmi","Telepon","Formulir Kontak","Pusat Bantuan","Kemitraan","Pengaduan"],
PBLOGODANMEREK:["Galeri Logo","Identitas Merek","Panduan Logo","Aset Merek","Penggunaan Merek","Pendaftaran Merek","Hak Cipta","Unduhan Logo"],
PBKERNEL:["Kernel Utama","Kernel Sistem","Kernel Perangkat","Kernel Modul","Arsitektur Kernel","Pengelolaan Kernel","Dokumentasi","Pembaruan Kernel"],
PBDRIVER:["Katalog Driver","Driver Perangkat","Driver Sistem","Driver Tampilan","Driver Audio","Driver Jaringan","Pemasangan Driver","Pembaruan Driver"],
PBKOMPONEN:["Katalog Komponen","Komponen Antarmuka","Komponen Sistem","Komponen Perangkat","Komponen Web","Modul Inti","Pustaka Komponen","Dokumentasi"],
PBACCT:["Akun Utama","Identitas Akun","Autentikasi","Otorisasi","Pengaturan Akun","Keamanan Akun","Sesi Pengguna","Pemulihan Akun"],
PBSISTEMOPERASI:["PUSAT SISTEM OPERASI","ARSITEKTUR SISTEM","PENGELOLAAN SISTEM","KEAMANAN SISTEM","PERANGKAT DAN DRIVER","PENYIMPANAN SISTEM","JARINGAN SISTEM","PENGEMBANGAN SISTEM","PEMANTAUAN SISTEM","DOKUMENTASI SISTEM"],
PBASYS:["Sistem Operasi","Arsitektur Sistem","Pengaturan Sistem","Pemantauan Sistem","Keamanan Sistem","Layanan Sistem","Dokumentasi Sistem","Pembaruan Sistem"],
PBASTORAGE:["Penyimpanan Utama","Penyimpanan Lokal","Penyimpanan Awan","Berkas dan Folder","Cadangan Data","Sinkronisasi","Pengelolaan Data","Pemulihan Data"],
PBAETC:["Konfigurasi ETC","Pengaturan Tambahan","Variabel Sistem","Berkas Konfigurasi","Kebijakan Sistem","Dokumentasi","Pemeliharaan","Pusat Bantuan"],
PBAMNT:["Manajemen AMNT","Pemantauan Layanan","Pengelolaan Proses","Administrasi Sistem","Pemeliharaan","Status Operasional","Dokumentasi","Pusat Bantuan"],
PEBA:["Pusat PEBA","Profil PEBA","Program","Publikasi","Dokumentasi","Informasi","Kemitraan","Kontak"],
RUANGAN:["Ruang Utama","Ruang Kerja","Ruang Rapat","Ruang Kolaborasi","Ruang Digital","Ruang Pengguna","Ruang Proyek","Pengaturan Ruang"],
PEBAPARTNER:["Daftar Partner","Mitra Utama","Mitra Teknologi","Mitra Media","Mitra Bisnis","Program Kemitraan","Pendaftaran Partner","Kontak Partner"],
PBABERITA:["Berita Utama","Berita Perusahaan","Berita Teknologi","Berita Produk","Siaran Pers","Artikel","Arsip Berita","Kirim Informasi"],
PBAINDUSTRI:["Industri Digital","Industri Teknologi","Industri Kreatif","Industri Media","Industri Perangkat","Riset Industri","Direktori Industri","Analisis"],
PBAMESIN:["Mesin Pencari","Mesin Sistem","Mesin Otomatisasi","Mesin Data","Mesin AI","Mesin Integrasi","Mesin Pengolah","Dokumentasi Mesin"],
PBAIQ:["Pusat AIQ","Kecerdasan Terapan","Mesin Pengetahuan","Analisis Cerdas","Asisten AIQ","Modul AIQ","Dokumentasi","Pengaturan"],
PBASQ:["Pusat ASQ","Standar Sistem","Kualitas Sistem","Pengujian","Validasi","Audit Sistem","Dokumentasi","Pusat Bantuan"],
PBAEQ:["Pusat AEQ","Evaluasi","Pengukuran","Analisis Kinerja","Standar Evaluasi","Laporan","Dokumentasi","Pusat Bantuan"],
PBATQ:["Pusat ATQ","Pengujian Teknologi","Pengukuran Teknis","Kontrol Mutu","Validasi Teknis","Laporan Uji","Dokumentasi","Pusat Bantuan"],
PBBOARD:["Papan Utama","Papan Kendali","Papan Informasi","Papan Proyek","Papan Status","Papan Analitik","Pengaturan","Dokumentasi"],
PBKRYBOARD:["Papan Ketik","Tata Letak","Tombol dan Pintasan","Bahasa Masukan","Pengaturan Papan Ketik","Aksesibilitas","Panduan","Dukungan"],
PBLAYAR:["Layar Utama","Tampilan Sistem","Resolusi","Tema Visual","Tampilan Perangkat","Aksesibilitas Layar","Pengaturan","Panduan"],
PBMEDIA:["Portal Media","Berita","Artikel","Galeri Foto","Video","Audio","Publikasi","Arsip Media"],
PBKEUANGAN:["Pusat Keuangan","Informasi Keuangan","Anggaran dan Perencanaan","Akuntansi","Laporan Keuangan","Pembayaran","Transaksi","Pengelolaan Aset","Pajak dan Kepatuhan","Dokumentasi Keuangan"],
PBKESEHATAN:["Pusat Kesehatan","Informasi Kesehatan","Kesehatan Digital","Kebugaran dan Kesejahteraan","Edukasi Kesehatan","Layanan Kesehatan","Keselamatan dan Pencegahan","Dokumentasi Kesehatan"],
PBKEAMANAN:["Pusat Keamanan","Keamanan Sistem","Keamanan Data","Privasi dan Perlindungan","Autentikasi dan Akses","Pemantauan Keamanan","Penanganan Insiden","Panduan Keamanan","Dokumentasi Keamanan"],
PBBANK:["Pusat Perbankan","Informasi Perbankan","Layanan Bank","Rekening dan Administrasi","Pembayaran dan Transfer","Kartu dan Transaksi","Keamanan Perbankan","Edukasi Keuangan","Dokumentasi Perbankan","Pusat Bantuan"]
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
const slugFolder=teks=>teks.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"BAGIAN";
const slugFolder=teks=>teks.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"BAGIAN";
const buatTautan=(nama,kategori,induk)=>{const a=document.createElement("a");const dasar="PB_SISTEM/"+kategori+"/";a.href=induk?dasar+slugFolder(induk)+"/"+slugFolder(nama)+"/PB_"+slugFolder(nama)+".html":dasar+slugFolder(nama)+"/PB_"+slugFolder(nama)+".html";a.textContent="|√ "+nama;a.setAttribute("aria-label",nama+" pada "+kategori);return a};
function daftarSubSubMenu(nama,item){
 const khusus=SUBMENU_MENU[nama]&&SUBMENU_MENU[nama][item];
 if(khusus)return khusus;
 return ["Pusat "+item,"Informasi "+item,"Panduan "+item,"Pengaturan "+item,"Dokumentasi "+item,"Bantuan "+item];
}
function bangunBagianHierarki(item,nama,kelas){
 const bagian=document.createElement("section");bagian.className=kelas;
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
  tombol.className="pemicu-kaki";tombol.type="button";tombol.textContent="√ "+nama;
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

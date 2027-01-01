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
PEBA:["Tentang PEBA","Pusat Informasi","Profil dan Sejarah","Visi dan Misi","Struktur Organisasi","Program Utama","Publikasi","Dokumentasi","Kemitraan","Pusat Bantuan","Kontak PEBA","Pembaruan"],
PBPRODUK:["Katalog Produk","Produk Digital","Produk Perangkat","Produk Perangkat Lunak","Produk Perangkat Keras","Produk Unggulan","Produk Terbaru","Paket Produk","Perbandingan Produk","Panduan Produk","Dukungan Produk","Pembaruan Produk"],
PBFITUR:["Semua Fitur","Fitur Utama","Fitur Keamanan","Fitur Pengguna","Fitur Pengelolaan","Fitur Otomatisasi","Fitur Integrasi","Fitur Pencarian","Fitur Analitik","Fitur Aksesibilitas","Panduan Fitur","Permintaan Fitur"],
PBSISTEMOPERASI:["PUSAT SISTEM OPERASI","ARSITEKTUR SISTEM","PENGELOLAAN SISTEM","KEAMANAN SISTEM","PERANGKAT DAN DRIVER","PENYIMPANAN SISTEM","JARINGAN SISTEM","PENGEMBANGAN SISTEM","PEMANTAUAN SISTEM","DOKUMENTASI SISTEM"],
PBHOSTING:["Paket Hosting","Hosting Web","Hosting Aplikasi","Hosting Statis","Hosting Dinamis","Pusat Server","Penyimpanan","Basis Data","Keamanan Server","Pemantauan","Migrasi Hosting","Panduan Hosting"],
PBDOMAIN:["Cari Domain","Domain Utama","Domain Indonesia","Domain Internasional","Subdomain","DNS dan Nameserver","Pengelolaan DNS","Sertifikat HTTPS","Domain Khusus","Perpanjangan Domain","Panduan Domain","Bantuan Domain"],
PBLISENSI:["Katalog Lisensi","Lisensi Perangkat Lunak","Lisensi Media","Lisensi Desain","Lisensi Penggunaan","Hak Cipta","Ketentuan Penggunaan","Lisensi Terbuka","Lisensi Komersial","Kebijakan Atribusi","Pendaftaran Lisensi","Pusat Bantuan"],
PBELANJAMEDIA:["Toko Media","Katalog Media","Foto dan Gambar","Video dan Animasi","Audio dan Suara","Desain Grafis","Templat Digital","Aset Kreatif","Paket Media","Lisensi Media","Pesanan Media","Bantuan Belanja"],
PBPERUSAHAAN:["Profil Perusahaan","Tentang Kami","Visi dan Misi","Kepemimpinan","Struktur Perusahaan","Struktur Organisasi","Bidang Usaha","Unit dan Divisi","Mitra Perusahaan","Karier","Berita Perusahaan","Dokumen Perusahaan","Hubungi Perusahaan"],
PBAPLIAKSI:["Katalog Aplikasi","Aplikasi Web","Aplikasi Seluler","Aplikasi Desktop","Aplikasi Sistem","Aplikasi Produktivitas","Aplikasi Pengembang","Pusat Unduhan"],
PBDESAIN:["Studio Desain","Desain Antarmuka","Desain Pengalaman","Desain Identitas","Desain Grafis","Desain Produk","Sistem Desain","Panduan Visual"],
PBKURS:["Kurs Mata Uang","Kalkulator Kurs","Nilai Tukar","Riwayat Kurs","Konversi Mata Uang","Data Referensi","Panduan Kurs","Pusat Informasi"],
PBBI:["Bahasa Indonesia","Kamus Bahasa","Ejaan dan Istilah","Penerjemahan","Tata Bahasa","Dokumen Bahasa","Literasi Digital","Pusat Referensi"],
PBPERURI:["Informasi Peruri","Layanan Digital","Dokumen Resmi","Verifikasi Dokumen","Sertifikasi","Informasi Publik","Panduan Layanan","Pusat Bantuan"],
PBINDONESIA:["Tentang Indonesia","Wilayah Indonesia","Budaya Indonesia","Bahasa Indonesia","Ekonomi Indonesia","Pendidikan","Teknologi Nasional","Informasi Publik"],
PBKONTAK:["Kontak Utama","Alamat Perusahaan","Email Resmi","Telepon","Formulir Kontak","Pusat Bantuan","Kemitraan","Pengaduan"],
PBLOGODANMEREK:["Galeri Logo","Identitas Merek","Panduan Logo","Aset Merek","Penggunaan Merek","Pendaftaran Merek","Hak Cipta","Unduhan Logo"],
PBKERNEL:["Kernel Utama","Kernel Sistem","Kernel Perangkat","Kernel Modul","Arsitektur Kernel","Pengelolaan Kernel","Dokumentasi","Pembaruan Kernel"],
PBDRIVER:["Katalog Driver","Driver Perangkat","Driver Sistem","Driver Tampilan","Driver Audio","Driver Jaringan","Pemasangan Driver","Pembaruan Driver"],
PBACCT:["Akun Utama","Identitas Akun","Autentikasi","Otorisasi","Pengaturan Akun","Keamanan Akun","Sesi Pengguna","Pemulihan Akun"],
PBASYS:["Sistem Operasi","Arsitektur Sistem","Pengaturan Sistem","Pemantauan Sistem","Keamanan Sistem","Layanan Sistem","Dokumentasi Sistem","Pembaruan Sistem"],
PBASTORAGE:["Penyimpanan Utama","Penyimpanan Lokal","Penyimpanan Awan","Berkas dan Folder","Cadangan Data","Sinkronisasi","Pengelolaan Data","Pemulihan Data"],
PBAETC:["Konfigurasi ETC","Pengaturan Tambahan","Variabel Sistem","Berkas Konfigurasi","Kebijakan Sistem","Dokumentasi","Pemeliharaan","Pusat Bantuan"],
PBAMNT:["Manajemen AMNT","Pemantauan Layanan","Pengelolaan Proses","Administrasi Sistem","Pemeliharaan","Status Operasional","Dokumentasi","Pusat Bantuan"],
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
PBAI:["Pusat AI","Asisten Digital","Model AI","Mesin Penalaran","Otomatisasi AI","Pengolahan Bahasa","Visi Komputer","Pencarian Cerdas"],
PBWEB:["Portal Web","Website Perusahaan","Website Produk","Website Layanan","Website Informasi","Pengembangan Web","Komponen Web","Dokumentasi Web"]
};const SUBMENU_MENU={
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

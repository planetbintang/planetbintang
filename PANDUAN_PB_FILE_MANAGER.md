# PB INTI √ PATTEREN √
## Pusat file manager repositori pb_
 
Repositori utama: planetbintang/pb_
Cabang kerja: io
Halaman utama: index.html
Tampilan: pb_inti.css
Logika: pb_inti.js
Terminal yang sudah ada: PB_TERMINAL_UTAMA.html
 
## Tujuan sistem
Menyediakan antarmuka pengelolaan folder dan berkas pada browser.
Menyediakan katalog pola garis dan bentuk geometris.
Menyediakan panel tautan repositori GitHub.
Mempertahankan terminal lama tanpa menghapus berkasnya.
 
## Akses pemilik
Identitas pemilik: PBPEMILIK
Aktivasi pertama meminta pemilik membuat kata sandi.
Kata sandi tidak disimpan sebagai teks biasa dalam kode.
Turunan kata sandi dibuat memakai PBKDF2 SHA-256.
Sesi masuk dibatasi pada tab browser.
Ini adalah kunci antarmuka lokal, bukan autentikasi server.
 
## Penyimpanan
Folder dan berkas disimpan dalam IndexedDB browser.
Kapasitas ditentukan kuota browser dan ruang perangkat.
Tidak ada kapasitas tanpa batas.
Ekspor dan pemulihan cadangan tersedia pada menu Sistem.
Data tidak otomatis tersinkron antarperangkat.
Data tidak otomatis masuk ke GitHub.
 
## Pengelolaan berkas
Membuat folder baru.
Membuat berkas teks.
Mengunggah berkas dari perangkat.
Mencari berkas berdasarkan nama.
Membuka dan menyunting berkas teks.
Mengunduh berkas.
Mengubah nama berkas dan folder.
Memindahkan berkas dan folder.
Menghapus berkas dan pohon folder.
Mengekspor seluruh data menjadi cadangan JSON.
Memulihkan cadangan JSON.
 
## Integrasi GitHub
Panel GitHub membuka repositori pb_.
Pengelolaan repositori melalui API belum diaktifkan.
Jangan menanam token akses dalam HTML atau JavaScript.
Integrasi tulis memerlukan autentikasi OAuth dan layanan server aman.
Repositori GitHub adalah penyimpanan kode sumber.
Repositori bukan penyimpanan pengguna tanpa batas.
 
## Hosting
Berkas dapat diterbitkan melalui layanan hosting statis.
Repositori saja tidak menjamin situs telah diterbitkan.
Gunakan HTTPS untuk konteks aman dan Web Crypto.
Tidak menggunakan GitHub Actions.
Tidak menggunakan GitHub Workflow.
Tidak menggunakan GitHub Copilot.
 
## Pemeliharaan
Jangan menghapus PB_TERMINAL_UTAMA.html.
Jangan menghapus berkas proyek lama yang tidak terkait.
Tambahkan berkas baru dengan nama deskriptif.
Gunakan pemisah garis bawah untuk nama berkas.
Pertahankan bahasa antarmuka Bahasa Indonesia.
Tinjau perubahan sebelum membuat commit.
Cadangkan data lokal secara berkala.
 
Pusat sistem: PB INTI √.

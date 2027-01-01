# Petunjuk pemasangan dan pengoperasian INTI.AIUONE

## Susunan berkas
- `index.html`: halaman utama media.
- `berita.html`: halaman baca artikel.
- `redaksi.html`: ruang penulisan berita untuk redaktur dan administrator.
- `tampilan/gaya.css`: gaya visual situs.
- `tampilan/aplikasi.js`: navigasi, pencarian, akun, dan langganan.
- `tampilan/berita.js`: pemuatan artikel berdasarkan alamat ringkas.
- `tampilan/konfigurasi.js`: alamat layanan API yang dipakai halaman utama dan halaman baca berita.
- `tampilan/redaksi.js`: pemeriksaan hak akses dan penerbitan artikel.
- `peladen_php/api.php`: layanan berita redaksi, kategori, akun, langganan, agregator RSS, dan arsip berita berhalaman.
- `peladen_php/perbarui_arsip.php`: tugas pengumpulan RSS melalui penjadwal CLI setiap lima menit.
- `basis_data/peningkatan_arsip_berita.sql`: peningkatan tabel arsip untuk pemasangan yang sudah berjalan.
- `basis_data/peningkatan_interaksi_berita.sql`: tabel permanen untuk jumlah baca, suka, komentar, dan bagikan.
- `peladen_php/penghubung.php`: koneksi basis data, sesi, dan kebijakan asal permintaan.
- `basis_data/inti_aiuone.sql`: struktur dan kategori awal MySQL/MariaDB.

## Penerbitan antarmuka statis
Repositori memakai cabang `io`. Aktifkan GitHub Pages melalui Settings > Pages, pilih penerbitan dari cabang `io` dan folder `/(root)`. Halaman utama statis dapat dibuka setelah GitHub menyelesaikan penerbitan.

GitHub Pages hanya melayani berkas statis. GitHub Pages tidak menjalankan PHP, tidak menyediakan MySQL, dan tidak menyediakan phpMyAdmin.

## Pemasangan layanan PHP
1. Siapkan hosting yang mendukung PHP 8.2 atau lebih baru, PDO MySQL, cURL, SimpleXML, mbstring, sesi PHP, dan HTTPS.
2. Salin folder `peladen_php` ke hosting. Pertahankan jalur `api.php`.
3. Buat basis data melalui phpMyAdmin, lalu impor `basis_data/inti_aiuone.sql`.
4. Atur variabel lingkungan hosting: `PB_DB_HOST`, `PB_DB_NAME`, `PB_DB_USER`, `PB_DB_PASS`.
5. Atur `PB_ALLOWED_ORIGIN` ke satu alamat asal situs yang tepat, misalnya `https://nama-domain-anda`. Jangan gunakan tanda bintang untuk situs yang memakai kuki sesi.
6. Pastikan layanan API hanya dapat diakses melalui HTTPS.

Jika antarmuka dan API berada pada domain yang sama, nilai bawaan `peladen_php/api.php` dapat digunakan. Jika API berada pada alamat lain, ubah nilai `window.INTI_AIUONE_API` pada `tampilan/konfigurasi.js` menjadi alamat lengkap, misalnya `https://api.nama-domain-anda/peladen_php/api.php`. Berkas konfigurasi tersebut sudah dimuat sebelum skrip utama dan skrip halaman baca berita.

Atur `PB_ALLOWED_ORIGIN` pada hosting PHP agar cocok persis dengan asal situs, tanpa tanda garis miring di akhir. Koneksi lintas asal memakai CORS dengan kredensial. Jika permintaan berasal dari asal yang diizinkan, penghubung mengatur kuki sesi `SameSite=None; Secure`; untuk satu asal, kuki tetap memakai `SameSite=Lax`. HTTPS wajib aktif pada layanan API. Gunakan satu domain induk bila memungkinkan karena kebijakan kuki pihak ketiga pada peramban dapat membatasi sesi lintas situs.

## Integrasi berita langsung dan arsip
Halaman utama membaca RSS melalui `GET peladen_php/api.php?tindakan=sindikasi`. Sumber yang dikonfigurasi adalah ANTARA Nasional, Detikcom, BBC News Indonesia, CNN Indonesia, CNBC Indonesia, Republika, CNA Indonesia, DW Indonesia, dan The Conversation Indonesia. Kanal ANTARA Yogyakarta telah dihapus.

Peramban memeriksa pembaruan setiap lima menit ketika halaman terlihat. Peladen menyimpan tembolok umpan lima menit, sedangkan setiap item yang berhasil diambil disimpan pada tabel `berita_sindikasi` dengan sidik tautan unik agar tidak tercatat ganda. API menyajikan arsip dengan paginasi 30 berita per halaman; tombol Muat berita berikutnya mengambil halaman berikutnya.

### Pemasangan arsip pada basis data yang sudah ada
Jalankan `basis_data/peningkatan_arsip_berita.sql` satu kali melalui phpMyAdmin. Untuk pemasangan baru, tabel arsip sudah disertakan dalam `basis_data/inti_aiuone.sql`.

### Dashboard penulis dan penyimpanan interaksi
Halaman utama menampilkan artikel terbit dalam grid kartu. Setiap kartu menampilkan jumlah pembacaan, suka, komentar, dan bagikan. Halaman `berita.html` memuat isi artikel penuh, daftar komentar, tombol suka, dan tombol bagikan.

Setelah masuk, pengguna dapat membuka Dashboard untuk menulis berita. Perubahan draf disimpan otomatis ke basis data ketika kolom judul, kategori, ringkasan, dan isi telah lengkap. Tombol Ajukan ke redaksi mengubah status menjadi `menunggu`; akun pembaca tidak memperoleh hak menerbitkan langsung. Redaktur atau administrator tetap menggunakan ruang redaksi yang telah ada untuk proses penerbitan.

Jumlah baca dihitung satu kali per sesi per artikel, sehingga pemuatan ulang dalam sesi yang sama tidak menggandakan hitungan. Suka disimpan unik per akun dan dapat dibatalkan. Komentar disimpan bersama akun penulis. Bagikan dihitung setelah tindakan bagikan berhasil dijalankan. Seluruh statistik disimpan pada tabel `berita_pembacaan`, `berita_suka`, `berita_komentar`, dan `berita_statistik`.

Untuk basis data yang sudah berjalan, impor `basis_data/peningkatan_interaksi_berita.sql` satu kali setelah arsip sebelumnya terpasang. Untuk pemasangan baru, tabel interaksi sudah disertakan pada `basis_data/inti_aiuone.sql`. Dashboard dan interaksi memerlukan layanan PHP serta MySQL aktif; penyimpanan peramban tidak menjadi sumber data utama.

### Penjadwal pengumpulan otomatis
Atur tugas cron pada hosting PHP agar dijalankan setiap lima menit. Contoh:
\`\`\`cron
*/5 * * * * /usr/bin/php /jalur/hosting/peladen_php/perbarui_arsip.php >/dev/null 2>&1
\`\`\`
Ganti jalur PHP dan lokasi berkas sesuai hosting. Berkas tugas hanya dapat dijalankan melalui CLI. Pastikan PHP CLI memakai variabel lingkungan basis data yang sama dengan situs.

Arsip dapat bertambah hingga jutaan baris secara bertahap selama sumber menerbitkan konten dan penyimpanan hosting mencukupi. Sistem tidak mengunduh jutaan artikel sekaligus dan tidak dapat menjamin jumlah tertentu: RSS hanya menyediakan item yang diterbitkan dan tersedia pada umpan saat pengambilan. Untuk pertumbuhan besar, gunakan indeks basis data, cadangan, pemantauan ruang, dan peningkatan kapasitas MySQL. Tampilan menampilkan judul/ringkasan dengan atribusi dan tautan artikel asli, bukan menyalin isi penuh. Hormati lisensi serta ketentuan tiap penerbit.

Daftar alamat dan domain sumber dikelola di fungsi `daftar_sumber_sindikasi()` pada `peladen_php/api.php`. Periksa kembali kebijakan dan ketersediaan RSS penerbit sebelum penggunaan komersial.

## Membuat akun administrator pertama
Registrasi publik selalu membuat akun berperan `pembaca`. Jangan mengubahnya melalui formulir publik. Setelah akun pemilik dibuat, jalankan perintah SQL berikut melalui phpMyAdmin untuk menaikkan akun yang benar:
```sql
UPDATE pengguna
SET peran = 'administrator'
WHERE alamat_surel = 'alamat-pemilik@domain-anda';
```
Ganti alamat surel dengan alamat akun pemilik yang sudah terdaftar. Pastikan tepat satu baris berubah. Untuk memberikan hak penerbitan terbatas, gunakan peran `redaktur`.

## Penggunaan
- Pembaca dapat mendaftar dan masuk melalui tombol pada halaman utama.
- Berita yang berstatus `terbit` tampil sebagai grid kartu pada halaman utama dan dapat dibaca penuh pada `berita.html`.
- Setelah masuk atau registrasi, pengguna dapat membuka Dashboard, menulis berita, melanjutkan draf, melihat statistik, dan mengajukan tulisan ke redaksi.
- Redaktur dan administrator dapat membuka `redaksi.html` untuk pemeriksaan dan penerbitan berita.
- Formulir langganan menyimpan alamat surel ke tabel `langganan`.

## Keamanan dan operasional
- Jangan menyimpan kata sandi basis data, token, atau berkas rahasia pada repositori.
- Gunakan kata sandi akun minimal 10 karakter; server menyimpan hasil `password_hash()`.
- Gunakan HTTPS, pembatasan laju permintaan, pencadangan basis data, pemantauan log, dan prosedur pemulihan.
- Terapkan verifikasi surel, kebijakan privasi, persetujuan langganan, dan mekanisme berhenti berlangganan sebelum layanan dibuka untuk publik.
- Batasi hak pengguna basis data hanya pada basis data aplikasi.
- Uji registrasi, masuk, keluar, sesi, langganan, pembacaan berita, hak redaksi, dan setiap umpan RSS pada lingkungan uji sebelum penggunaan produksi.

## Status fungsional
Antarmuka dan endpoint PHP telah disiapkan dalam repositori. Autentikasi, dashboard penulis, penyimpanan draf, statistik pembaca, komentar, suka, bagikan, penerbitan berita, dan penyimpanan langganan baru berfungsi setelah PHP dan MySQL dipasang, migrasi basis data dijalankan, alamat API diatur, serta sesi dan CORS dikonfigurasi pada hosting yang sesuai. Penerbitan GitHub Pages tidak mengaktifkan backend tersebut.

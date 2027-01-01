# Sistem KATA dan Katalog Aktif √OS

Aplikasi: `aplikasi.html` (folder ini). Halaman utama repository menautkannya melalui tombol **Buka Sistem √OS**.

## Struktur
- `SISTEM_AKUN/autentikasi.js`: registrasi, login, sesi, dan logout lokal.
- `SISTEM_KATA/mesin-kata.js`: normalisasi, tokenisasi Unicode, pencocokan kamus inti, aturan imbuhan sederhana, klasifikasi aksi/objek/syarat/negasi/urutan, serta ekstraksi poin.
- `MONITORING/monitor-pemrosesan.js`: penyimpanan riwayat lokal maksimal 40 proses.
- `aplikasi.html`, `aplikasi.css`, `aplikasi.js`: antarmuka, alur autentikasi, panel pemrosesan, monitoring, dan pemanggilan katalog PEBA.
- `../...`: katalog 12.000 modul yang dimuat melalui `peba/catalog.js`.

## Alur pemrosesan
1. Terima instruksi.
2. Normalisasi karakter dan spasi.
3. Tokenisasi kata dan angka.
4. Cocokkan token dengan kamus inti/aturan.
5. Kelompokkan aksi, objek, penghubung, negasi, syarat, dan urutan.
6. Ekstrak poin bernomor, huruf, bullet, atau tanda centang.
7. Tampilkan ringkasan, token, serta jejak monitoring dan simpan riwayat.

## Batas keamanan dan kemampuan
Implementasi ini adalah **mode lokal browser**. Data akun berada di localStorage perangkat/browser, kata sandi tidak disimpan dalam bentuk teks biasa dan diverifikasi dengan PBKDF2-SHA-256 melalui Web Crypto. Sesi berada di sessionStorage. Ini bukan autentikasi server: tidak ada sinkronisasi lintas perangkat, pemulihan akun, kontrol akses server, atau proteksi dari pengguna/perangkat yang menguasai browser. Jangan gunakan kata sandi penting. Untuk produksi, pindahkan akun dan sesi ke backend dengan HTTPS, database, rate limiting, verifikasi email, dan kebijakan keamanan server.

Kamus saat ini adalah kamus inti awal yang tertanam di modul, bukan keseluruhan kosakata Bahasa Indonesia. Kata di luar kamus diberi status **belum dikenal**, bukan dianggap sebagai fakta. Analisis logika adalah pemrosesan berbasis aturan, bukan model AI generatif. Perluasan kosakata dapat dilakukan dengan menambah entri kamus dan aturan yang diuji.

## Jalankan
Buka `aplikasi.html` melalui GitHub Pages/HTTPS atau server statis yang mendukung JavaScript ES Modules. Registrasi akun lokal, lalu masuk untuk membuka workspace.

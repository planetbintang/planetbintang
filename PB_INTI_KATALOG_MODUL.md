# PB INTI √ · KATALOG MODUL INTI

## Identitas proyek
- Repositori: `planetbintang/pb_`
- Cabang kerja: `io`
- Antarmuka: `index.html`
- Lembar gaya: `pb_inti.css`
- Pengendali aplikasi: `pb_inti.js`
- Aset pola: `PB_INTI_POLA.svg`
- Terminal lama: `PB_TERMINAL_UTAMA.html`

## Prinsip pemeliharaan
1. Pertahankan semua berkas lama yang tidak diminta untuk diubah.
2. Gunakan Bahasa Indonesia untuk label antarmuka dan dokumentasi.
3. Gunakan garis bawah sebagai pemisah nama berkas.
4. Jangan menambahkan GitHub Actions, Workflow, atau Copilot.
5. Jangan menanam kata sandi, token, atau rahasia di berkas publik.
6. Setiap perubahan harus dapat ditinjau dan dipulihkan.
7. Buat cadangan data pengguna sebelum pemindahan besar.
8. Jangan menganggap repositori sebagai ruang simpan tanpa batas.

## Modul antarmuka
### Modul kepala
Menampilkan identitas PB INTI, simbol pusat, dan status penyimpanan.
### Modul masuk
Meminta identitas PBPEMILIK dan kata sandi rahasia yang dibuat pemilik.
### Modul ruang kerja
Menjadi wadah seluruh halaman pengelolaan.
### Modul navigasi
Mengalihkan halaman terminal, berkas, pola, GitHub, dan sistem.
### Modul terminal
Menampilkan terminal lama melalui halaman terminal yang telah tersedia.
### Modul berkas
Menampilkan daftar folder dan berkas dalam penyimpanan browser.
### Modul pencarian
Menyaring nama berkas dan folder yang tersedia.
### Modul folder
Membuat, membuka, memindahkan, mengganti nama, dan menghapus folder.
### Modul berkas teks
Membuat, membuka, menyunting, menyimpan, dan mengunduh teks.
### Modul unggah
Menerima berkas dari perangkat pengguna.
### Modul editor
Menyunting jenis teks yang didukung browser.
### Modul cadangan
Mengekspor dan memulihkan data dalam format JSON.
### Modul pola
Menyajikan contoh garis, kisi, lingkaran, segitiga, persegi, dan simbol.
### Modul GitHub
Menyediakan tautan repositori dan cabang kerja.
### Modul sistem
Menjelaskan status penyimpanan dan batas penggunaan.
### Modul keamanan
Menyimpan turunan kata sandi lokal, bukan kata sandi asli.

## Modul pola visual
- Garis sejajar: pengulangan horisontal dan vertikal.
- Garis silang: persilangan dua arah.
- Kisi: bidang kotak berulang.
- Lingkaran: bentuk lengkung tertutup.
- Segitiga: bentuk tiga sisi.
- Persegi: bidang empat sisi seimbang.
- Belah ketupat: bentuk empat sisi diagonal.
- Simbol √: penanda pusat sistem.
- Pola latar: aset vektor `PB_INTI_POLA.svg`.

## Modul katalog komponen Pattern
Folder: katalog_pattern/
- PB_KOMPONEN_PATTERN.html: halaman katalog komponen visual.
- PB_KOMPONEN_PATTERN.css: aturan tampilan dan pola geometris.
- PB_KOMPONEN_PATTERN.js: pencarian, pemilihan, pratinjau, dan pengaturan pola.
- PB_KATALOG_PATTERN.md: dokumentasi komponen dan pemeliharaan.

Komponen tersedia: garis sejajar, garis silang, kisi kotak, titik teratur, lingkaran, segitiga, persegi, belah ketupat, gelombang, dan simbol inti.
Akses dari menu Pola pada halaman utama melalui tautan Katalog Komponen Pattern.
Modul berdiri terpisah dan tidak mengubah penyimpanan IndexedDB atau autentikasi lokal.

## Katalog geometri File Manager √
- Halaman: `PB_GEOMETRI_FILE_MANAGER.html`.
- Lembar gaya: `PB_GEOMETRI_FILE_MANAGER.css`.
- Pengendali: `PB_GEOMETRI_FILE_MANAGER.js`.
- Akses dari File Manager utama melalui tombol Geometri File Manager √.
- Bahasa dasar: titik, garis bawah, tambah, silang, dan simbol pusat √.
- Bentuk garis: tegak, mendatar, diagonal kiri, diagonal kanan, dan persilangan.
- Bentuk bingkai: sudut kiri atas, kanan atas, kiri bawah, kanan bawah, serta empat lengkung.
- Posisi titik: tengah, atas, bawah, kiri, kanan, dan empat sudut.
- Komponen isi: teks, angka, simbol, grafik, gambar, video, dan film.
- Katalog mendukung pencarian, penyaringan kategori, dan penyalinan simbol.
- Halaman berdiri sebagai modul terpisah dan tidak mengubah penyimpanan IndexedDB atau autentikasi.
- Gaya visual menggunakan latar putih, aksen biru, kisi tipis, dan tata letak responsif.

## Pusat geometri File Manager √
- Integrasi tampilan utama berada di dalam ruang File Manager pada `index.html`.
- Gaya pusat: `PB_PUSAT_GEOMETRI_FILE_MANAGER.css`.
- Inti pusat ditampilkan sebagai simpul `√` dengan delapan arah navigasi.
- Delapan arah menghubungkan dokumen, terbaru, gambar, favorit, video, unduhan, semua berkas, dan repositori.
- Kotak komponen meliputi folder, berkas, gambar, video, modul, dan aksi.
- Tautan memakai atribut lokasi File Manager yang sudah ada agar navigasi tetap menggunakan pengendali penyimpanan sebelumnya.
- Tata letak kisi responsif untuk layar desktop, tablet, dan ponsel.
- Lapisan visual tidak mengubah data IndexedDB, autentikasi, ataupun operasi berkas.
- Warna komponen: putih, biru, dan biru muda; simbol geometri menggunakan titik, garis, sudut, lengkung, dan pusat `√`.

## Batas sistem saat ini
- IndexedDB menyimpan data di browser/perangkat yang sedang digunakan.
- Kuota penyimpanan ditentukan browser, sistem operasi, dan ruang perangkat.
- Tidak ada jaminan penyimpanan tanpa batas.
- Data lokal tidak otomatis tersinkron ke GitHub atau perangkat lain.
- Panel GitHub belum menjalankan operasi tulis melalui API.
- Autentikasi saat ini bukan autentikasi server dan tidak melindungi file statis dari pengunjung yang dapat mengakses sumber.
- Untuk autentikasi sungguhan, diperlukan layanan server, penyimpanan rahasia sisi server, sesi aman, dan HTTPS.
- Untuk penyimpanan jarak jauh, diperlukan layanan penyimpanan dengan kuota, kebijakan, dan biaya yang jelas.

## Penerbitan
Gunakan hosting statis yang mendukung HTTPS untuk menerbitkan halaman.
Pastikan halaman utama `index.html` dan aset CSS, JavaScript, SVG tersedia pada jalur yang sama.
Jangan mengaktifkan pipeline otomatis yang tidak diminta.
Periksa pengaturan publikasi hosting secara manual pada penyedia hosting.

## Bahasa geometri menyeluruh √
- Lembar gaya: `PB_BAHASA_GEOMETRI_MENYELURUH.css`.
- Diterapkan setelah seluruh lembar gaya utama melalui `index.html), sehingga menjadi lapisan tampilan global.
- Tipografi komponen memakai keluarga monospace agar teks, angka, kode, dan simbol tampil konsisten.
- Titik `.`, garis bawah `_`, tambah `+`, silang `x), garis tegak, garis mendatar, diagonal, lengkung, dan simbol `√` menjadi aksen pada bingkai, tombol, menu, kartu, bidang, serta navigasi.
- Kotak dan panel memakai kisi titik, garis putus, sudut, dan penanda fokus; warna tetap putih dan biru.
- Lapisan ini hanya mengatur presentasi, tidak mengganti teks data pengguna, struktur penyimpanan, autentikasi, atau fungsi JavaScript.
- Tata letak tetap responsif untuk ponsel, tablet, dan desktop serta menghormati pengaturan pengurangan gerak.


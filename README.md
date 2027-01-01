# PLANETBINTANG

**√ OS INDONESIA · PLANETBINTANG ROOT SYSTEM**

Pusat integrasi seluruh lapisan sistem berada pada `√/pusat_sistem.json`. Penghubung runtime inti mendaftarkan 16 direktori pusat dan memeriksa status integrasinya melalui registri sistem.

PlanetBintang adalah ruang kerja web dengan identitas visual putih-biru yang menyatukan antarmuka utama, pengelolaan berkas repositori, pencarian tampilan, terminal perintah dasar, dan navigasi repositori PlanetBintang.

- **Repositori:** https://github.com/planetbintang/pb.planetbintang
- **Situs:** https://planetbintang.github.io/
- **Cabang penerbitan:** `io`
- **Bahasa antarmuka:** Bahasa Indonesia
- **Lisensi dan sertifikasi:** Informasi lisensi, sertifikasi, dan kepatuhan harus mengikuti dokumen resmi yang diterbitkan pemilik atau lembaga berwenang.

## Tujuan Sistem

1. Menyediakan halaman utama PlanetBintang sebagai titik masuk layanan dan aplikasi.
2. Menyatukan navigasi aplikasi dan akses baca terhadap berkas repositori.
3. Menyediakan pencarian berkas antarmuka berbasis nama, jalur, dan protokol alamat PlanetBintang.
4. Menampilkan kelompok repositori berdasarkan huruf A sampai Z melalui RILEMANAJER.
5. Menetapkan identitas merek, tata letak, aksen, dan footer sertifikasi yang konsisten.
6. Menjadi landasan integrasi layanan AI, penyimpanan, runtime, dan layanan web berikutnya.

## Fitur Antarmuka

### 1. Identitas PlanetBintang
- Logo utama pada sudut kiri atas.
- Nama merek PLANETBINTANG.
- Tombol menu utama.
- Identitas visual yang dapat digunakan kembali pada bagian footer.
- Aset logo berada di `.planetbintang/identitas/logo_planetbintang.webp`.

### 2. Tampilan √ OS INDONESIA
- Halaman utama dengan latar putih-biru.
- Tata letak responsif untuk layar komputer dan perangkat seluler.
- Menu aplikasi berbentuk tombol ikon dan teks.
- Area pencarian utama.
- Kisi navigasi repositori A sampai Z.
- Panel aplikasi dan jendela kerja.

### 3. Menu Aplikasi
Menu utama menyediakan akses ke:
- **Aplikasi** — membuka panel aplikasi.
- **File Manager** — menelusuri direktori dan membaca berkas repositori.
- **Browser** — membuka alamat web melalui panel browser.
- **Pengaturan** — ruang antarmuka pengaturan sistem.
- **Terminal** — menjalankan perintah dasar yang tersedia pada antarmuka.

### 4. File Manager dan RILEMANAJER
- Membaca daftar folder dan berkas melalui GitHub Contents API.
- Menampilkan jalur repositori, cabang, dan direktori aktif.
- Menelusuri folder dan kembali ke folder induk.
- Mencari nama berkas pada direktori yang sedang dibuka.
- Membaca pratinjau teks berkas.
- Mengenali jenis berkas berdasarkan ekstensi.
- Membuka halaman repositori dan sumber berkas di GitHub.
- Menyediakan pemuatan ulang data dan penghapusan cache lokal.
- RILEMANAJER menyediakan pemilihan kelompok repositori A sampai Z berdasarkan indeks repositori.

**Batas akses:** implementasi halaman statis ini menggunakan akses baca publik. Repositori privat memerlukan backend terautentikasi dan pengelolaan token yang aman. Jangan menaruh token, kata sandi, atau kunci API di berkas frontend.

### 5. Pencarian Tampilan
- Memindai pohon berkas repositori secara rekursif.
- Memprioritaskan berkas berekstensi `.html` dan `.aeea`.
- Mencari berdasarkan nama dan jalur berkas.
- Mendukung pola alamat `pb://`.
- Menampilkan daftar hasil dan pratinjau terisolasi.
- Membatasi hasil pencarian agar penggunaan antarmuka tetap terkendali.

### 6. Browser
- Menerima alamat situs.
- Menampilkan halaman melalui bingkai pratinjau.
- Memisahkan area alamat dari area tampilan halaman.

### 7. Terminal
Perintah dasar yang tersedia pada antarmuka:
- `bantuan` — menampilkan daftar perintah.
- `status` — menampilkan ringkasan status antarmuka.
- `ls` — menampilkan item direktori yang telah dimuat.
- `repo` — menampilkan alamat repositori utama.
- `bersihkan` — membersihkan keluaran terminal.

Terminal ini merupakan terminal perintah sisi antarmuka, bukan akses shell server atau sistem operasi host.

### 8. Pengaturan dan Status
- Panel pengaturan sebagai ruang kendali antarmuka.
- Indikator status sistem.
- Tombol notifikasi, jaringan, suara, kecerahan, dan daya pada bilah atas sebagai elemen antarmuka.
- Status pemuatan data dan pesan kesalahan untuk proses yang gagal.

### 9. Footer Identitas dan Sertifikasi
- Area identitas dan standarisasi PlanetBintang.
- Kartu identitas dengan lambang yang menggunakan aset logo utama.
- Tata letak dua kolom yang berubah menjadi satu kolom pada layar kecil.
- Keterangan lisensi, standar, dan sertifikasi sebagai informasi identitas.

**Catatan kepatuhan:** tampilan kartu sertifikasi bukan bukti bahwa sertifikat ISO, lisensi, pengakuan pemerintah, atau akreditasi tertentu telah diperoleh. Cantumkan nomor, penerbit, ruang lingkup, dan masa berlaku hanya setelah dokumen resmi tersedia.

## Peta Sistem dan Integrasi

| Bagian | Tanggung jawab |
|---|---|
| Antarmuka utama | Identitas, navigasi, pencarian, panel, dan footer |
| Mesin antarmuka | Pengendalian panel, jendela, dan interaksi pengguna |
| GitHub Contents API | Membaca daftar isi repositori publik |
| GitHub Git Trees API | Mengambil indeks pohon berkas untuk pencarian |
| Raw GitHub | Membaca isi berkas teks |
| Penyimpanan lokal peramban | Menyimpan cache indeks dan daftar direktori |
| RILEMANAJER | Navigasi repositori dan berkas |
| Mesin AI | Titik integrasi melalui `mesin_ai/mesin.js` |
| Aset identitas | Logo dan sumber daya merek PlanetBintang |

### Pemetaan Ekstensi Sistem

| Ekstensi | Peran yang dikenali |
|---|---|
| `.aeea` | Antarmuka dan orkestrasi |
| `.ae` | Penyimpanan internal |
| `.ea` | Pertukaran data publik |
| `.ieje` | Lapisan integrasi |
| `.nz` | Konfigurasi inti |
| `.reic` | Definisi sistem |
| `.reicss` | Gaya tampilan |
| `.reicjs` | Logika mesin |
| `.reicdb` | Skema basis data |
| `.reicg` | Dokumen sistem |

Pemetaan di atas merupakan pengenalan jenis berkas pada antarmuka. Dukungan baca, validasi, penyimpanan, atau eksekusi penuh untuk setiap format harus disediakan oleh mesin pemroses yang sesuai. Berkas tidak dijalankan secara otomatis hanya karena ekstensinya dikenali.

## Struktur Berkas Utama

```text
planetbintang.github.io/
├── .planetbintang/
│   └── identitas/
│       └── logo_planetbintang.webp
├── mesin_ai/
│   └── mesin.js
├── index.html
└── README.md
```

Struktur di atas menunjukkan berkas utama yang dirujuk oleh halaman beranda. Direktori dan berkas lain yang sudah ada tetap menjadi bagian repositori dan tidak perlu dihapus untuk memperbarui dokumentasi ini.

## Alur Kerja Sistem

1. Pengunjung membuka halaman PlanetBintang.
2. Peramban memuat antarmuka dan aset identitas.
3. Pengguna memilih menu atau memasukkan kata pencarian.
4. File Manager meminta daftar direktori dari GitHub API.
5. Pencarian tampilan mengambil indeks pohon berkas dan menyaring hasil.
6. RILEMANAJER memuat indeks repositori, lalu membuka direktori atau berkas yang dipilih.
7. Cache lokal membantu mengurangi permintaan berulang.
8. Pesan status ditampilkan ketika data berhasil dimuat atau terjadi kegagalan.

## Penerbitan GitHub Pages

Sumber situs dikelola pada cabang `io`. Pastikan konfigurasi GitHub Pages menggunakan penerbitan dari cabang dan direktori sumber yang benar sesuai pengaturan repositori.

Alamat situs: https://planetbintang.github.io/

Setelah perubahan didorong ke cabang penerbitan:
1. Periksa perubahan pada halaman repositori.
2. Pastikan aset logo dan berkas mesin AI tersedia pada jalur yang dirujuk.
3. Buka situs dan periksa tampilan desktop serta seluler.
4. Uji menu, pencarian, File Manager, RILEMANAJER, browser, dan terminal.
5. Periksa tab Actions atau status GitHub Pages jika situs belum menampilkan perubahan.

## Standar Pengembangan

- Gunakan Bahasa Indonesia yang baku dan konsisten pada antarmuka serta dokumentasi.
- Pertahankan kode, fitur, dan berkas lama ketika melakukan perubahan.
- Hindari penghapusan atau penggantian sistem tanpa alasan teknis yang jelas.
- Gunakan nama folder dan berkas berbahasa Indonesia untuk penambahan baru jika sesuai dengan fungsi.
- Gunakan garis bawah `_` sebagai pemisah nama bila diperlukan; hindari tanda hubung pada nama baru.
- Jangan membuat folder kosong atau berkas tanpa isi.
- Terapkan desain putih-biru PlanetBintang secara konsisten.
- Pastikan tampilan dapat digunakan dengan papan ketik dan memiliki fokus yang terlihat.
- Sediakan pesan kesalahan yang jelas dan jangan menampilkan rahasia sistem.
- Validasi perubahan sebelum penerbitan.

## Keamanan dan Batasan

- Halaman statis tidak dapat mengakses repositori privat tanpa layanan autentikasi backend.
- Cache peramban bukan basis data pusat dan dapat dihapus oleh pengguna.
- Terminal yang tersedia bukan shell server.
- Panel atau tombol antarmuka tidak berarti layanan perangkat keras telah terhubung.
- Pratinjau halaman eksternal dapat dibatasi oleh kebijakan keamanan situs tujuan.
- Integrasi AI memerlukan layanan backend, pengaturan izin, dan pengelolaan kunci secara aman.
- Status sertifikasi dan kepatuhan harus didukung bukti resmi.

## Pengembangan Berikutnya

Prioritas pengembangan yang dapat diterapkan secara bertahap:
1. Backend autentikasi GitHub dengan izin minimum.
2. Mesin pencarian berkas dengan indeks yang dapat diperbarui.
3. Pengelola berkas dengan operasi tambah, baca, ubah, dan hapus yang tervalidasi.
4. Penyimpanan data terpusat dan pencadangan.
5. Runtime khusus untuk format REIC dan format PlanetBintang lainnya.
6. Integrasi AI melalui layanan backend yang aman.
7. Pencatatan aktivitas, pemantauan kesehatan sistem, dan pemulihan kesalahan.
8. Pengujian otomatis untuk antarmuka, API, keamanan, dan penerbitan.

---

**PLANETBINTANG · √ OS INDONESIA**  
Dokumentasi fitur, antarmuka, dan arsitektur sistem repositori.


## Protokol PB — Integrasi Inti

Protokol PB diterapkan pada repositori ini melalui direktori `.planetbintang/protokol_pb/`.

- `konfigurasi_pb.reic`: standar lapisan, aturan integrasi, keamanan, dan status layanan.
- `mesin_protokol_pb.js`: mesin inti peramban dengan pendaftaran layanan, status, peristiwa lokal, dan pemeriksaan kesehatan.
- `README.md`: petunjuk penggunaan direktori protokol.

Mesin Protokol PB dimuat oleh `index.html` tanpa mengganti mesin antarmuka atau mesin AI yang sudah ada. Antarmuka publik menandai kesiapan Protokol PB. Integrasi AI, autentikasi repositori privat, penyimpanan pusat, dan layanan eksternal tetap memerlukan backend aman; semuanya tidak dinyatakan aktif sebelum benar-benar dikonfigurasi.

Antarmuka pemrograman tersedia melalui `window.PB`: `periksa()`, `daftarLayanan()`, `daftarkanLayanan(data)`, `perbaruiStatus(nama, status)`, `kirim(nama, data)`, dan `dengarkan(nama, fungsi)`.


## PlanetBintang Root System

Mesin inti berada di `.planetbintang/inti/mesin_akar.js` dan dimuat oleh halaman utama melalui `index.html`. Mesin ini menyediakan:

- Konversi bilangan bulat ke biner dan kembali, validasi bit, operasi DAN/ATAU/XOR, serta penjumlahan biner dengan deteksi limpahan.
- Operasi aritmetika bilangan bulat aman, faktor persekutuan terbesar, dan kelipatan persekutuan terkecil.
- Resolusi identitas `.`, `:`, `pb://planetbintang`, `pb://planetbintang.github.io`, `pb://planetbintang.com`, dan `pb://com.planetbintang`.
- Validasi jalur agar alamat tidak dapat keluar dari akar melalui segmen `..`.
- Sidik jari SHA-256 melalui Web Crypto pada konteks peramban yang mendukungnya.
- Pemeriksaan mandiri untuk biner, aritmetika, pemetaan alamat, alfabet, dan angka.

Antarmuka mengakses mesin melalui objek global `PB.akar`. Contoh pemakaian pada konsol peramban:

```javascript
PB.akar.biner.keBiner(42);
PB.akar.biner.tambah("1010", "0011");
PB.akar.aritmetika.hitung("kali", 7, 6);
PB.akar.alamat.urai("pb://planetbintang.github.io");
PB.akar.periksa();
```

Mesin ini merupakan inti sisi peramban. Akses privat GitHub, kunci API, DNS, dan layanan AI tetap harus dijalankan melalui backend terautentikasi; kredensial tidak boleh ditanam di JavaScript publik.


### Registri komponen dan pengujian

- `.planetbintang/inti/registri_sistem.js` mencatat komponen, dependensi, status, dan urutan pemuatan sistem.
- `.planetbintang/inti/uji_mesin_akar.js` menyediakan pemeriksaan mandiri untuk algoritma biner, aritmetika, resolusi alamat, dan registri.
- Kedua berkas dimuat oleh `index.html` setelah mesin akar.

Setelah halaman utama selesai dimuat, jalankan pengujian melalui konsol peramban dengan `PB.jalankanPengujian()`. Registri dapat diperiksa melalui `PB.registriSistem.periksa()`. Hasilnya dilaporkan sebagai objek terstruktur dan peristiwa `pb:uji:selesai`.


## Mesin Integrasi Akar dan Algoritma

Mesin integrasi tambahan dimuat langsung oleh `index.html` setelah mesin akar dan sebelum registri sistem.

Berkas penerapan:
- `.planetbintang/inti/mesin_integrasi.js` — penghubung protokol PB, normalisasi jalur, operasi biner, aritmetika bilangan bulat, algoritma pengurutan dan pencarian, registri layanan, peristiwa, penyimpanan lokal berversi, catatan aktivitas, dan pemeriksaan kesehatan.
- `.planetbintang/inti/uji_integrasi.js` — pengujian mandiri untuk resolusi alamat, keamanan jalur, operasi biner, aritmetika, dan algoritma.
- `index.html` — memuat mesin dan pengujian integrasi tanpa menghapus pemuatan sistem yang telah ada.

Antarmuka pemrograman tersedia melalui `window.PBIntegrasi`:
- `alamat.uraikan(alamat)` untuk alias `.`, `:`, `pb://planetbintang`, `pb://planetbintang.github.io`, `pb://planetbintang.com`, dan `pb://com.planetbintang`.
- `biner.keBiner()`, `biner.dariBiner()`, `biner.tambah()`, dan `biner.operasi()`.
- `aritmetika.hitung()`, `aritmetika.fpb()`, `aritmetika.kpk()`, `aritmetika.faktorial()`, `aritmetika.prima()`, dan `aritmetika.fibonacci()`.
- `algoritma.urutGabung()` dan `algoritma.cariBiner()`.
- `layanan.daftar()`, `layanan.ambil()`, `layanan.semua()`, `layanan.ubahStatus()`, `layanan.urutan()`, dan `layanan.periksa()`.
- `penyimpanan.simpan()`, `penyimpanan.baca()`, dan `penyimpanan.hapus()` untuk penyimpanan lokal peramban.
- `kesehatan()` dan `uji()` untuk pemeriksaan mesin.

### Cakupan berkas

Repositori telah memiliki lebih dari 5.000 berkas sebelum perubahan ini. Pemeriksaan pohon Git pada cabang `io` mengembalikan sekurang-kurangnya 62.809 entri berkas sebelum respons pemindaian terpotong. Karena itu, penerapan ini menambahkan mesin integrasi pada struktur yang sudah ada, bukan menggandakan ribuan berkas bernama acak atau mengklaim bahwa setiap berkas lama telah diuji sebagai layanan aktif.

Angka 1.500 baris kode per berkas tidak diterapkan secara massal: hal tersebut akan menghasilkan jutaan baris kode duplikatif dan tidak menjadikan setiap berkas lebih fungsional. Kode inti ditambahkan sebagai mesin yang dapat dipanggil, diuji, dan didaftarkan. Ekstensi khusus tetap diperlakukan sebagai data sampai runtime khususnya tersedia; tidak ada eksekusi kode tidak tepercaya hanya berdasarkan nama ekstensi.

### Batas operasional

Mesin ini berjalan di peramban GitHub Pages. Penyimpanan yang disediakan adalah penyimpanan lokal peramban, bukan basis data pusat. Akses tulis repositori privat, sinkronisasi antarpengguna, layanan AI jarak jauh, dan operasi server tetap memerlukan backend terautentikasi. Status layanan eksternal tidak dinyatakan aktif sebelum koneksi dan pemeriksaannya benar-benar tersedia.


## Integrasi Menyeluruh PlanetBintang

Sistem inti PlanetBintang pada cabang `io` menggunakan dua mesin yang saling terhubung:

- `.planetbintang/layanan/mesin_layanan_terpadu.js`: registri 124 layanan, kendali akses berbasis peran, validasi muatan, transaksi data lokal, adaptor, peristiwa, audit, pemeriksaan kesehatan, aritmetika, representasi biner, dan sidik digital SHA-256.
- `.planetbintang/layanan/pemetaan_repositori.js`: pemetaan 127 direktori akar dan 25 berkas akar, klasifikasi 43 ekstensi, validasi jalur turunan, pencarian berkas yang telah didaftarkan, statistik, dan jejak audit.
- `index.html`: memuat kedua mesin setelah mesin inti dan registri lama. Berkas lama dipertahankan.

Pemetaan direktori bekerja berdasarkan awalan jalur. Dengan demikian, jalur turunan seperti `galeri/index.html` dan `vmdesktopreic/aplikasi/mesin.js` dapat divalidasi tanpa menulis ulang seluruh berkas di dalam direktori tersebut. Berkas turunan dapat dimasukkan ke indeks runtime melalui fungsi `PB.pemetaanRepositori.daftarkanBerkas(jalur, rincian)`.

Pemeriksaan runtime yang dilakukan pada mesin pemetaan menghasilkan 127 direktori terdaftar, 25 berkas akar, dan status kesehatan baik. Pemeriksaan mesin layanan menghasilkan 124 layanan terdaftar dengan status sehat. Pengujian tersebut memeriksa kode mesin dan operasi dasarnya; pengujian peramban langsung serta publikasi GitHub Pages tetap perlu diverifikasi terpisah.

Pemetaan ini tidak berarti seluruh berkas repositori telah diubah menjadi 1.500 baris kode. Isi dan fungsi setiap berkas lama tetap dipertahankan. Pengembangan berikutnya harus memperluas fungsi nyata berdasarkan tanggung jawab masing-masing berkas, bukan menambahkan baris pengisi.

## Penghubung Keseluruhan Aplikasi

Berkas `.planetbintang/inti/penghubung_keseluruhan.js` dimuat setelah mesin inti, registri, layanan, dan pengujian. Penghubung ini mendaftarkan aplikasi yang direktori akarnya telah diverifikasi pada cabang `io` (Galeri, VM Desktop REIC, OS Media, RILE, Aireber, Aicair, VendorDomain, dan WebAplikasi), menjalankan pemeriksaan registri inti, serta menerbitkan `pb:keseluruhan:siap`. API tersedia melalui `PB.keseluruhan` dan `PBKeseluruhan`.

Status TERSEDIA pada peta aplikasi berarti alamat dan identitas aplikasi telah didaftarkan, bukan bahwa seluruh fungsi aplikasi atau backend eksternalnya telah diuji aktif. Urutan pemuatan protokol, mesin akar, mesin integrasi, registri, layanan, pengujian, dan penghubung juga telah ditambahkan pada `index.html` untuk delapan aplikasi yang direktori dan halaman utamanya berhasil diverifikasi: `galeri/`, `vmdesktopreic/`, `osmedia/`, `rile/`, `aireber/`, `aicair/`, `vendordomain/`, dan `webaplikasi/`.

## Mesin Layanan Terpadu

Mesin layanan terpadu berada pada `.planetbintang/layanan/mesin_layanan_terpadu.js` dan dimuat oleh `index.html`. Mesin ini mendaftarkan 124 definisi layanan lintas lapisan CORE, CONNECT, AEEA, DATA, SECURITY, API, RUNTIME, AI, SYNC, dan PUBLISH. Fungsinya meliputi validasi masukan, pembatasan tindakan berdasarkan peran, adaptor layanan, peristiwa, transaksi data lokal, audit, pemeriksaan kesehatan, aritmetika, operasi biner, dan sidik digital melalui Web Crypto.

Pengujian terpadu berada pada `.planetbintang/layanan/uji_layanan_terpadu.js`. Pengujian dimuat setelah mesin layanan dan hasilnya tersedia melalui `PB.hasilUjiLayanan`. Registrasi definisi layanan dihubungkan dengan registri sistem yang sudah ada tanpa menghapus mesin lama.

**Batas operasional:** registrasi layanan bukan bukti bahwa penyedia eksternal sudah terhubung. Layanan AI, basis data jarak jauh, autentikasi lintas pengguna, DNS, pembayaran, dan server memerlukan endpoint, kredensial, izin, serta backend yang benar. Jangan menaruh rahasia pada berkas JavaScript publik GitHub Pages.


---

## √</planetbintang>.@reber:_'perintah' — Pusat FILEMANAJER

> Katalog operasional dan pintu masuk untuk repositori planetbintang. Bagian ini bersifat dokumentasi dan templat; jalankan perintah hanya pada lingkungan yang Anda kendalikan.

### Launcher repositori

- [Buka seluruh repositori planetbintang](https://github.com/planetbintang?tab=repositories)
- [Cari kode dan berkas](https://github.com/search?q=org%3Aplanetbintang&type=code)
- [Pusat FILEMANAJER](https://github.com/planetbintang/planetbintang.pb)
- [GitHub Pages dan pengaturan publikasi](https://docs.github.com/pages)

### Katalog sistem

| Komponen | Fungsi |
|---|---|
| HTML | Struktur halaman, panel, menu, dan tampilan launcher |
| CSS | Tata letak, pola garis, bentuk, warna, dan tampilan responsif |
| JavaScript | Navigasi antarmuka, pencarian lokal, dan pemantauan tampilan |
| Domain | Nama host publik; gunakan domain yang telah dimiliki dan diverifikasi |
| Server | Lingkungan layanan sisi server; tidak disediakan oleh README |
| Shell | Perintah administrasi yang dijalankan manual pada terminal tepercaya |
| Hosting | GitHub Pages untuk konten statis atau penyedia hosting server terpisah |
| Runtime | Browser untuk Pages; runtime server hanya pada host yang mendukungnya |
| Monitoring | Pemeriksaan ketersediaan, log, status publikasi, dan kesehatan layanan |
| Proses | Rencana rilis, pemeriksaan, sinkronisasi, dan pemulihan |

### Templat launcher HTML

Simpan sebagai berkas halaman tersendiri, misalnya `PB_LAUNCER_UTAMA.html`. README tidak mengeksekusi kode ini.

```html
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>FILEMANAJER planetbintang</title>
  <style>
    :root { color-scheme: dark; font-family: system-ui, sans-serif; }
    body { margin: 0; padding: 2rem; background: #101522; color: #edf2ff; }
    main { max-width: 900px; margin: auto; }
    a { color: #8fc7ff; }
    .panel { border: 1px solid #53617b; border-radius: 14px; padding: 1rem; }
    nav { display: flex; flex-wrap: wrap; gap: 1rem; }
  </style>
</head>
<body>
  <main>
    <h1>√ FILEMANAJER planetbintang</h1>
    <p>Pusat navigasi repositori dan katalog sistem.</p>
    <section class="panel">
      <nav>
        <a href="https://github.com/planetbintang?tab=repositories">Repositori</a>
        <a href="https://github.com/planetbintang/planetbintang.pb">Pusat sistem</a>
        <a href="https://github.com/search?q=user%3Aplanetbintang&type=code">Pencarian kode</a>
      </nav>
    </section>
    <p id="status" role="status">Status: antarmuka siap.</p>
  </main>
  <script>
    "use strict";
    const statusPanel = document.getElementById("status");
    statusPanel.textContent = "Status: launcher berjalan di peramban.";
  </script>
</body>
</html>
```

### Shell operasional

Jalankan manual dari terminal tepercaya. Ganti nilai contoh sesuai repositori dan cabang yang benar.

```sh
#!/bin/sh
set -eu
AKAR_REPOSITORI="planetbintang"
NAMA_REPOSITORI="GANTI_NAMA_REPOSITORI"
CABANG="GANTI_CABANG"
printf '%s\\n' "√ Pemeriksaan repositori: $AKAR_REPOSITORI/$NAMA_REPOSITORI"
git status --short
git branch --show-current
git remote -v
printf '%s\\n' "Periksa perubahan sebelum melakukan commit atau push."
```

### Domain, server, hosting, dan runtime

1. Pastikan domain dimiliki, DNS dikelola, dan HTTPS aktif sebelum publikasi.
2. Atur sumber publikasi pada pengaturan GitHub Pages repositori yang bersangkutan.
3. Gunakan GitHub Pages hanya untuk HTML, CSS, JavaScript sisi klien, dan aset statis.
4. Tempatkan API, basis data, proses latar, dan shell server pada layanan server terpisah yang mendukungnya.
5. Simpan rahasia sebagai pengaturan rahasia penyedia layanan; jangan menaruh token, kata sandi, atau kunci privat di README maupun kode publik.

### Monitoring dan proses kerja

- [ ] Periksa cabang utama dan status perubahan.
- [ ] Periksa tautan launcher, aset, dan konsol peramban.
- [ ] Periksa status GitHub Pages dan domain khusus.
- [ ] Pantau ketersediaan host server melalui layanan monitoring.
- [ ] Tinjau log runtime dan catat kegagalan.
- [ ] Uji pemulihan sebelum rilis.
- [ ] Catat tanggal, perubahan, dan hasil pemeriksaan.

### Pola integrasi aman

Pertahankan berkas dan riwayat yang sudah ada. Tinjau perbedaan sebelum menulis, gunakan perubahan tambahan yang terukur, dan jangan menimpa konfigurasi proyek. Sinkronisasi lintas repositori harus memakai akses resmi, izin minimum, serta pemeriksaan hasil pada setiap repositori.

**Batas eksekusi:** README adalah dokumen. Tautan launcher dapat dibuka, tetapi perintah shell, server, monitoring, dan sinkronisasi tidak berjalan otomatis hanya karena dicantumkan di sini.

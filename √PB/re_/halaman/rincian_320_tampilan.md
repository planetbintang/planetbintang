# Rancangan 320 Tampilan Sistem √/(pb://) — PLANETBINTANG

> Dokumen rancangan operasional untuk repositori `planetbintang/planetbintang.com`, cabang `io`, direktori `√PB/re_`. Acuan pola antarmuka: halaman utama, repositori, berkas, riwayat, masalah, permintaan tarik, proyek, tindakan, keamanan, pengaturan, dan komponen Primer pada referensi yang diberikan. Identitas, bahasa, dan alur tetap milik PlanetBintang.

## Standar antarmuka global

- Merek: PLANETBINTANG dan lambang √; alamat sistem menggunakan `pb://`.
- Warna: putih, biru utama, biru muda untuk keadaan terpilih; tanpa neon dan tanpa kartu kaca.
- Kerangka: kepala global, jejak navigasi, navigasi kelompok, panel kerja, panel rincian, dan pemberitahuan.
- Tombol: tindakan utama berwarna biru; tindakan sekunder berbingkai; tindakan berbahaya dipisahkan dan memerlukan konfirmasi.
- Setiap kontrol harus terhubung ke fungsi, validasi, keadaan pemuatan, keadaan kosong, keadaan gagal, dan umpan balik keberhasilan.
- Data yang memerlukan autentikasi atau hak tulis tidak boleh disamarkan sebagai operasi berhasil. Tampilkan kebutuhan izin dan sumber layanan.
- Perubahan kode harus mempertahankan versi lama, menggunakan pemeriksaan konflik, serta menyimpan jejak perubahan.

## Kontrak halaman

Setiap tampilan memiliki alamat `pb://<kelompok>/<id_tampilan>`, judul, tujuan, susunan panel, komponen, tombol, alur kerja, validasi, keadaan kosong/gagal, dan sumber data. Semua halaman menggunakan tata letak responsif dan navigasi papan ketik.

## 1. Beranda dan Dasbor — 20 tampilan

**Tujuan kelompok:** Ringkasan utama, aktivitas akun, pemberitahuan, dan pintasan.

**Pola tata letak kelompok:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan.

**Kontrak tombol kelompok:** Perbarui, Saring, Tandai dibaca, Buka rincian. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data.

**Validasi dan keadaan:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 1. Ringkasan aktivitas

- **Alamat:** `pb://beranda_dan_dasbor/ringkasan_aktivitas`.
- **Tujuan fungsi:** Halaman ini menyajikan ringkasan aktivitas dengan data yang sesuai ruang kerja beranda dan dasbor. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Ringkasan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Buka rincian ringkasan aktivitas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 2. Umpan aktivitas

- **Alamat:** `pb://beranda_dan_dasbor/umpan_aktivitas`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola umpan aktivitas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Tabel data; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Saring umpan aktivitas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 3. Pemberitahuan terbaru

- **Alamat:** `pb://beranda_dan_dasbor/pemberitahuan_terbaru`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pemberitahuan terbaru berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Panel rincian; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Perbarui pemberitahuan terbaru**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 4. Repositori terbaru

- **Alamat:** `pb://beranda_dan_dasbor/repositori_terbaru`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk repositori terbaru. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Riwayat aktivitas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Ekspor atau salin rujukan repositori terbaru**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 5. Kontribusi terbaru

- **Alamat:** `pb://beranda_dan_dasbor/kontribusi_terbaru`.
- **Tujuan fungsi:** Halaman ini menyajikan kontribusi terbaru dengan data yang sesuai ruang kerja beranda dan dasbor. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Ringkasan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Buka rincian kontribusi terbaru**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 6. Aktivitas tim

- **Alamat:** `pb://beranda_dan_dasbor/aktivitas_tim`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola aktivitas tim. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Tabel data; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Saring aktivitas tim**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 7. Pintasan sistem

- **Alamat:** `pb://beranda_dan_dasbor/pintasan_sistem`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pintasan sistem berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Panel rincian; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Perbarui pintasan sistem**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 8. Tugas tertunda

- **Alamat:** `pb://beranda_dan_dasbor/tugas_tertunda`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk tugas tertunda. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Riwayat aktivitas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Ekspor atau salin rujukan tugas tertunda**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 9. Permintaan tinjauan

- **Alamat:** `pb://beranda_dan_dasbor/permintaan_tinjauan`.
- **Tujuan fungsi:** Halaman ini menyajikan permintaan tinjauan dengan data yang sesuai ruang kerja beranda dan dasbor. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Ringkasan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Buka rincian permintaan tinjauan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 10. Status pembangunan

- **Alamat:** `pb://beranda_dan_dasbor/status_pembangunan`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola status pembangunan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Tabel data; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Saring status pembangunan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 11. Status keamanan

- **Alamat:** `pb://beranda_dan_dasbor/status_keamanan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian status keamanan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Panel rincian; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Perbarui status keamanan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 12. Ikhtisar trafik

- **Alamat:** `pb://beranda_dan_dasbor/ikhtisar_trafik`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk ikhtisar trafik. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Riwayat aktivitas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Ekspor atau salin rujukan ikhtisar trafik**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 13. Aktivitas tersimpan

- **Alamat:** `pb://beranda_dan_dasbor/aktivitas_tersimpan`.
- **Tujuan fungsi:** Halaman ini menyajikan aktivitas tersimpan dengan data yang sesuai ruang kerja beranda dan dasbor. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Ringkasan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Buka rincian aktivitas tersimpan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 14. Aktivitas yang diikuti

- **Alamat:** `pb://beranda_dan_dasbor/aktivitas_yang_diikuti`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola aktivitas yang diikuti. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Tabel data; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Saring aktivitas yang diikuti**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 15. Pencarian cepat

- **Alamat:** `pb://beranda_dan_dasbor/pencarian_cepat`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pencarian cepat berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Panel rincian; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Perbarui pencarian cepat**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 16. Riwayat kunjungan

- **Alamat:** `pb://beranda_dan_dasbor/riwayat_kunjungan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk riwayat kunjungan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Riwayat aktivitas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Ekspor atau salin rujukan riwayat kunjungan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 17. Pusat pemberitahuan

- **Alamat:** `pb://beranda_dan_dasbor/pusat_pemberitahuan`.
- **Tujuan fungsi:** Halaman ini menyajikan pusat pemberitahuan dengan data yang sesuai ruang kerja beranda dan dasbor. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Ringkasan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Buka rincian pusat pemberitahuan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 18. Ringkasan akun

- **Alamat:** `pb://beranda_dan_dasbor/ringkasan_akun`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola ringkasan akun. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Tabel data; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Saring ringkasan akun**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 19. Pusat pembaruan

- **Alamat:** `pb://beranda_dan_dasbor/pusat_pembaruan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pusat pembaruan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Panel rincian; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Perbarui pusat pembaruan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 20. Preferensi dasbor

- **Alamat:** `pb://beranda_dan_dasbor/preferensi_dasbor`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk preferensi dasbor. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman menampilkan ringkasan akun; kolom utama berisi kartu metrik dan umpan aktivitas; sisi kanan berisi panel pemberitahuan serta pintasan. Komponen khusus halaman: Riwayat aktivitas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Perbarui, Saring, Tandai dibaca, Buka rincian. Tindakan khusus halaman: **Ekspor atau salin rujukan preferensi dasbor**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memuat aktivitas → menggabungkan ringkasan → memilih kartu → membuka sumber data. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan keadaan kosong saat belum ada aktivitas; tandai data yang belum tersinkron. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 2. Repositori — 20 tampilan

**Tujuan kelompok:** Penemuan, pembuatan, pengelompokan, dan pengelolaan repositori.

**Pola tata letak kelompok:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan.

**Kontrak tombol kelompok:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan.

**Validasi dan keadaan:** Validasi nama unik, visibilitas, izin, dan konflik nama. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 21. Semua repositori

- **Alamat:** `pb://repositori/semua_repositori`.
- **Tujuan fungsi:** Halaman ini menyajikan semua repositori dengan data yang sesuai ruang kerja repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Filter tersimpan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Buka rincian semua repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 22. Repositori publik

- **Alamat:** `pb://repositori/repositori_publik`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola repositori publik. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Paginasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Saring repositori publik**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 23. Repositori privat

- **Alamat:** `pb://repositori/repositori_privat`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian repositori privat berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Pengurutan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Perbarui repositori privat**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 24. Repositori internal

- **Alamat:** `pb://repositori/repositori_internal`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk repositori internal. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Pilihan banyak baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Ekspor atau salin rujukan repositori internal**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 25. Repositori fork

- **Alamat:** `pb://repositori/repositori_fork`.
- **Tujuan fungsi:** Halaman ini menyajikan repositori fork dengan data yang sesuai ruang kerja repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Filter tersimpan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Buka rincian repositori fork**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 26. Repositori berbintang

- **Alamat:** `pb://repositori/repositori_berbintang`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola repositori berbintang. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Paginasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Saring repositori berbintang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 27. Repositori yang diarsipkan

- **Alamat:** `pb://repositori/repositori_yang_diarsipkan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian repositori yang diarsipkan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Pengurutan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Perbarui repositori yang diarsipkan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 28. Repositori yang dipin

- **Alamat:** `pb://repositori/repositori_yang_dipin`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk repositori yang dipin. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Pilihan banyak baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Ekspor atau salin rujukan repositori yang dipin**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 29. Repositori terbaru

- **Alamat:** `pb://repositori/repositori_terbaru`.
- **Tujuan fungsi:** Halaman ini menyajikan repositori terbaru dengan data yang sesuai ruang kerja repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Filter tersimpan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Buka rincian repositori terbaru**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 30. Repositori paling aktif

- **Alamat:** `pb://repositori/repositori_paling_aktif`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola repositori paling aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Paginasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Saring repositori paling aktif**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 31. Repositori milik tim

- **Alamat:** `pb://repositori/repositori_milik_tim`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian repositori milik tim berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Pengurutan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Perbarui repositori milik tim**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 32. Repositori organisasi

- **Alamat:** `pb://repositori/repositori_organisasi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk repositori organisasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Pilihan banyak baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Ekspor atau salin rujukan repositori organisasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 33. Buat repositori baru

- **Alamat:** `pb://repositori/buat_repositori_baru`.
- **Tujuan fungsi:** Halaman ini menyajikan buat repositori baru dengan data yang sesuai ruang kerja repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Filter tersimpan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Buka rincian buat repositori baru**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 34. Impor repositori

- **Alamat:** `pb://repositori/impor_repositori`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola impor repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Paginasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Saring impor repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 35. Transfer repositori

- **Alamat:** `pb://repositori/transfer_repositori`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian transfer repositori berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Pengurutan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Perbarui transfer repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 36. Arsip repositori

- **Alamat:** `pb://repositori/arsip_repositori`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk arsip repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Pilihan banyak baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Ekspor atau salin rujukan arsip repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 37. Pulihkan repositori

- **Alamat:** `pb://repositori/pulihkan_repositori`.
- **Tujuan fungsi:** Halaman ini menyajikan pulihkan repositori dengan data yang sesuai ruang kerja repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Filter tersimpan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Buka rincian pulihkan repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 38. Visibilitas repositori

- **Alamat:** `pb://repositori/visibilitas_repositori`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola visibilitas repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Paginasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Saring visibilitas repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 39. Label repositori

- **Alamat:** `pb://repositori/label_repositori`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian label repositori berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Pengurutan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Perbarui label repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 40. Templat repositori

- **Alamat:** `pb://repositori/templat_repositori`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk templat repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala halaman memuat nama ruang dan tombol Buat repositori; bilah penyaring di atas daftar; tabel menampilkan nama, visibilitas, bahasa, cabang, dan pembaruan. Komponen khusus halaman: Pilihan banyak baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat repositori, Impor, Saring, Urutkan, Arsipkan. Tindakan khusus halaman: **Ekspor atau salin rujukan templat repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Memilih repositori → memeriksa izin → membuka ruang repositori atau formulir pembuatan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi nama unik, visibilitas, izin, dan konflik nama. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 3. Berkas dan Kode Sumber — 20 tampilan

**Tujuan kelompok:** Penjelajahan direktori, pembacaan, penyuntingan, dan pencarian kode.

**Pola tata letak kelompok:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas.

**Kontrak tombol kelompok:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit.

**Validasi dan keadaan:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 41. Daftar berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/daftar_berkas`.
- **Tujuan fungsi:** Halaman ini menyajikan daftar berkas dengan data yang sesuai ruang kerja berkas dan kode sumber. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Penyorotan sintaks; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Buka rincian daftar berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 42. Pohon direktori

- **Alamat:** `pb://berkas_dan_kode_sumber/pohon_direktori`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pohon direktori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Nomor baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Saring pohon direktori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 43. Pratinjau berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/pratinjau_berkas`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pratinjau berkas berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Pencarian dalam berkas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Perbarui pratinjau berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 44. Penyunting berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/penyunting_berkas`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk penyunting berkas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Perbandingan versi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Ekspor atau salin rujukan penyunting berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 45. Penyunting banyak berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/penyunting_banyak_berkas`.
- **Tujuan fungsi:** Halaman ini menyajikan penyunting banyak berkas dengan data yang sesuai ruang kerja berkas dan kode sumber. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Penyorotan sintaks; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Buka rincian penyunting banyak berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 46. Buat berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/buat_berkas`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola buat berkas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Nomor baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Saring buat berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 47. Unggah berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/unggah_berkas`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian unggah berkas berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Pencarian dalam berkas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Perbarui unggah berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 48. Unduh berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/unduh_berkas`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk unduh berkas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Perbandingan versi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Ekspor atau salin rujukan unduh berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 49. Salin jalur berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/salin_jalur_berkas`.
- **Tujuan fungsi:** Halaman ini menyajikan salin jalur berkas dengan data yang sesuai ruang kerja berkas dan kode sumber. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Penyorotan sintaks; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Buka rincian salin jalur berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 50. Pencarian kode

- **Alamat:** `pb://berkas_dan_kode_sumber/pencarian_kode`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pencarian kode. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Nomor baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Saring pencarian kode**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 51. Pencarian simbol

- **Alamat:** `pb://berkas_dan_kode_sumber/pencarian_simbol`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pencarian simbol berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Pencarian dalam berkas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Perbarui pencarian simbol**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 52. Pencarian teks

- **Alamat:** `pb://berkas_dan_kode_sumber/pencarian_teks`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk pencarian teks. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Perbandingan versi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Ekspor atau salin rujukan pencarian teks**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 53. Pencarian nama berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/pencarian_nama_berkas`.
- **Tujuan fungsi:** Halaman ini menyajikan pencarian nama berkas dengan data yang sesuai ruang kerja berkas dan kode sumber. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Penyorotan sintaks; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Buka rincian pencarian nama berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 54. Perbandingan berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/perbandingan_berkas`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola perbandingan berkas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Nomor baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Saring perbandingan berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 55. Riwayat berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/riwayat_berkas`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian riwayat berkas berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Pencarian dalam berkas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Perbarui riwayat berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 56. Riwayat baris

- **Alamat:** `pb://berkas_dan_kode_sumber/riwayat_baris`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk riwayat baris. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Perbandingan versi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Ekspor atau salin rujukan riwayat baris**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 57. Atribusi perubahan

- **Alamat:** `pb://berkas_dan_kode_sumber/atribusi_perubahan`.
- **Tujuan fungsi:** Halaman ini menyajikan atribusi perubahan dengan data yang sesuai ruang kerja berkas dan kode sumber. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Penyorotan sintaks; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Buka rincian atribusi perubahan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 58. Tampilan mentah

- **Alamat:** `pb://berkas_dan_kode_sumber/tampilan_mentah`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola tampilan mentah. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Nomor baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Saring tampilan mentah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 59. Izin berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/izin_berkas`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian izin berkas berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Pencarian dalam berkas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Perbarui izin berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 60. Penghapusan berkas

- **Alamat:** `pb://berkas_dan_kode_sumber/penghapusan_berkas`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk penghapusan berkas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Jejak direktori di atas; panel kiri berupa pohon berkas; panel tengah berupa daftar atau editor; panel kanan memuat rincian dan riwayat berkas. Komponen khusus halaman: Perbandingan versi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat berkas, Unggah, Sunting, Simpan, Hapus, Salin jalur. Tindakan khusus halaman: **Ekspor atau salin rujukan penghapusan berkas**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → buka direktori → pilih berkas → pratinjau atau sunting → tinjau perubahan → simpan commit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah penyimpanan tanpa isi; periksa konflik versi dan izin tulis. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 4. Cabang dan Riwayat Perubahan — 20 tampilan

**Tujuan kelompok:** Cabang, commit, tag, perbandingan, dan pemulihan versi.

**Pola tata letak kelompok:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas.

**Kontrak tombol kelompok:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan.

**Validasi dan keadaan:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 61. Semua cabang

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/semua_cabang`.
- **Tujuan fungsi:** Halaman ini menyajikan semua cabang dengan data yang sesuai ruang kerja cabang dan riwayat perubahan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Grafik riwayat; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Buka rincian semua cabang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 62. Cabang bawaan

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/cabang_bawaan`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola cabang bawaan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Metadata commit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Saring cabang bawaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 63. Cabang aktif

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/cabang_aktif`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian cabang aktif berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Perbandingan rentang; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Perbarui cabang aktif**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 64. Cabang terlindungi

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/cabang_terlindungi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk cabang terlindungi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Rujukan permanen; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Ekspor atau salin rujukan cabang terlindungi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 65. Buat cabang

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/buat_cabang`.
- **Tujuan fungsi:** Halaman ini menyajikan buat cabang dengan data yang sesuai ruang kerja cabang dan riwayat perubahan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Grafik riwayat; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Buka rincian buat cabang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 66. Ganti nama cabang

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/ganti_nama_cabang`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola ganti nama cabang. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Metadata commit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Saring ganti nama cabang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 67. Hapus cabang

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/hapus_cabang`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian hapus cabang berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Perbandingan rentang; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Perbarui hapus cabang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 68. Gabungkan cabang

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/gabungkan_cabang`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk gabungkan cabang. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Rujukan permanen; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Ekspor atau salin rujukan gabungkan cabang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 69. Bandingkan cabang

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/bandingkan_cabang`.
- **Tujuan fungsi:** Halaman ini menyajikan bandingkan cabang dengan data yang sesuai ruang kerja cabang dan riwayat perubahan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Grafik riwayat; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Buka rincian bandingkan cabang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 70. Grafik cabang

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/grafik_cabang`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola grafik cabang. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Metadata commit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Saring grafik cabang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 71. Semua commit

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/semua_commit`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian semua commit berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Perbandingan rentang; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Perbarui semua commit**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 72. Rincian commit

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/rincian_commit`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk rincian commit. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Rujukan permanen; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Ekspor atau salin rujukan rincian commit**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 73. Riwayat commit

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/riwayat_commit`.
- **Tujuan fungsi:** Halaman ini menyajikan riwayat commit dengan data yang sesuai ruang kerja cabang dan riwayat perubahan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Grafik riwayat; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Buka rincian riwayat commit**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 74. Perbandingan commit

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/perbandingan_commit`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola perbandingan commit. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Metadata commit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Saring perbandingan commit**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 75. Tag rilis

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/tag_rilis`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian tag rilis berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Perbandingan rentang; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Perbarui tag rilis**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 76. Buat tag

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/buat_tag`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk buat tag. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Rujukan permanen; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Ekspor atau salin rujukan buat tag**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 77. Catatan perubahan

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/catatan_perubahan`.
- **Tujuan fungsi:** Halaman ini menyajikan catatan perubahan dengan data yang sesuai ruang kerja cabang dan riwayat perubahan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Grafik riwayat; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Buka rincian catatan perubahan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 78. Pemulihan commit

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/pemulihan_commit`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pemulihan commit. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Metadata commit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Saring pemulihan commit**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 79. Riwayat penulis

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/riwayat_penulis`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian riwayat penulis berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Perbandingan rentang; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Perbarui riwayat penulis**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 80. Grafik jaringan

- **Alamat:** `pb://cabang_dan_riwayat_perubahan/grafik_jaringan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk grafik jaringan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah pemilih cabang di bagian atas; daftar commit berbentuk garis waktu; panel rincian menampilkan pembuat, waktu, pesan, dan perubahan berkas. Komponen khusus halaman: Rujukan permanen; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat cabang, Bandingkan, Buat tag, Pulihkan, Salin SHA. Tindakan khusus halaman: **Ekspor atau salin rujukan grafik jaringan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih referensi sumber dan tujuan → hitung perbedaan → tampilkan perubahan → konfirmasi tindakan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Periksa referensi sah, leluhur commit, dan konflik sebelum perubahan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 5. Masalah dan Pelacakan Tugas — 20 tampilan

**Tujuan kelompok:** Pelaporan masalah, penugasan, label, tonggak, dan siklus penyelesaian.

**Pola tata letak kelompok:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak.

**Kontrak tombol kelompok:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status.

**Validasi dan keadaan:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 81. Semua masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/semua_masalah`.
- **Tujuan fungsi:** Halaman ini menyajikan semua masalah dengan data yang sesuai ruang kerja masalah dan pelacakan tugas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Label warna; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Buka rincian semua masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 82. Masalah terbuka

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/masalah_terbuka`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola masalah terbuka. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Penanggung jawab; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Saring masalah terbuka**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 83. Masalah tertutup

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/masalah_tertutup`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian masalah tertutup berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Tonggak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Perbarui masalah tertutup**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 84. Masalah saya

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/masalah_saya`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk masalah saya. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Diskusi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Ekspor atau salin rujukan masalah saya**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 85. Masalah ditugaskan

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/masalah_ditugaskan`.
- **Tujuan fungsi:** Halaman ini menyajikan masalah ditugaskan dengan data yang sesuai ruang kerja masalah dan pelacakan tugas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Label warna; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Buka rincian masalah ditugaskan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 86. Masalah tanpa penanggung jawab

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/masalah_tanpa_penanggung_jawab`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola masalah tanpa penanggung jawab. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Penanggung jawab; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Saring masalah tanpa penanggung jawab**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 87. Buat masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/buat_masalah`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian buat masalah berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Tonggak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Perbarui buat masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 88. Templat masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/templat_masalah`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk templat masalah. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Diskusi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Ekspor atau salin rujukan templat masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 89. Formulir masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/formulir_masalah`.
- **Tujuan fungsi:** Halaman ini menyajikan formulir masalah dengan data yang sesuai ruang kerja masalah dan pelacakan tugas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Label warna; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Buka rincian formulir masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 90. Label masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/label_masalah`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola label masalah. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Penanggung jawab; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Saring label masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 91. Tonggak masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/tonggak_masalah`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian tonggak masalah berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Tonggak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Perbarui tonggak masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 92. Filter masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/filter_masalah`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk filter masalah. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Diskusi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Ekspor atau salin rujukan filter masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 93. Pencarian masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/pencarian_masalah`.
- **Tujuan fungsi:** Halaman ini menyajikan pencarian masalah dengan data yang sesuai ruang kerja masalah dan pelacakan tugas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Label warna; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Buka rincian pencarian masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 94. Komentar masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/komentar_masalah`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola komentar masalah. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Penanggung jawab; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Saring komentar masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 95. Riwayat masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/riwayat_masalah`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian riwayat masalah berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Tonggak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Perbarui riwayat masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 96. Tautan masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/tautan_masalah`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk tautan masalah. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Diskusi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Ekspor atau salin rujukan tautan masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 97. Duplikasi masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/duplikasi_masalah`.
- **Tujuan fungsi:** Halaman ini menyajikan duplikasi masalah dengan data yang sesuai ruang kerja masalah dan pelacakan tugas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Label warna; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Buka rincian duplikasi masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 98. Prioritas masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/prioritas_masalah`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola prioritas masalah. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Penanggung jawab; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Saring prioritas masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 99. Penutupan masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/penutupan_masalah`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian penutupan masalah berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Tonggak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Perbarui penutupan masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 100. Pemulihan masalah

- **Alamat:** `pb://masalah_dan_pelacakan_tugas/pemulihan_masalah`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk pemulihan masalah. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah status terbuka/tertutup; daftar masalah dengan nomor, judul, label, penanggung jawab; panel samping untuk filter dan tonggak. Komponen khusus halaman: Diskusi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat masalah, Tugaskan, Tambah label, Komentar, Tutup, Buka kembali. Tindakan khusus halaman: **Ekspor atau salin rujukan pemulihan masalah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat atau pilih masalah → lengkapi metadata → simpan → pantau komentar dan status. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib; label dan penanggung jawab harus berasal dari data yang tersedia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 6. Permintaan Tarik dan Tinjauan Kode — 20 tampilan

**Tujuan kelompok:** Usulan perubahan, pemeriksaan diff, persetujuan, dan penggabungan.

**Pola tata letak kelompok:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris.

**Kontrak tombol kelompok:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan.

**Validasi dan keadaan:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 101. Semua permintaan tarik

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/semua_permintaan_tarik`.
- **Tujuan fungsi:** Halaman ini menyajikan semua permintaan tarik dengan data yang sesuai ruang kerja permintaan tarik dan tinjauan kode. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Diff berdampingan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Buka rincian semua permintaan tarik**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 102. Permintaan terbuka

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/permintaan_terbuka`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola permintaan terbuka. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Komentar baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Saring permintaan terbuka**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 103. Permintaan tertutup

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/permintaan_tertutup`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian permintaan tertutup berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Status pemeriksaan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Perbarui permintaan tertutup**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 104. Permintaan draf

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/permintaan_draf`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk permintaan draf. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Riwayat tinjauan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Ekspor atau salin rujukan permintaan draf**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 105. Buat permintaan tarik

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/buat_permintaan_tarik`.
- **Tujuan fungsi:** Halaman ini menyajikan buat permintaan tarik dengan data yang sesuai ruang kerja permintaan tarik dan tinjauan kode. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Diff berdampingan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Buka rincian buat permintaan tarik**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 106. Perbandingan cabang

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/perbandingan_cabang`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola perbandingan cabang. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Komentar baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Saring perbandingan cabang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 107. Berkas berubah

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/berkas_berubah`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian berkas berubah berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Status pemeriksaan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Perbarui berkas berubah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 108. Tinjauan percakapan

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/tinjauan_percakapan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk tinjauan percakapan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Riwayat tinjauan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Ekspor atau salin rujukan tinjauan percakapan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 109. Tinjauan sebaris

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/tinjauan_sebaris`.
- **Tujuan fungsi:** Halaman ini menyajikan tinjauan sebaris dengan data yang sesuai ruang kerja permintaan tarik dan tinjauan kode. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Diff berdampingan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Buka rincian tinjauan sebaris**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 110. Daftar peninjau

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/daftar_peninjau`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola daftar peninjau. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Komentar baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Saring daftar peninjau**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 111. Permintaan tinjauan

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/permintaan_tinjauan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian permintaan tinjauan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Status pemeriksaan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Perbarui permintaan tinjauan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 112. Persetujuan tinjauan

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/persetujuan_tinjauan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk persetujuan tinjauan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Riwayat tinjauan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Ekspor atau salin rujukan persetujuan tinjauan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 113. Permintaan perubahan

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/permintaan_perubahan`.
- **Tujuan fungsi:** Halaman ini menyajikan permintaan perubahan dengan data yang sesuai ruang kerja permintaan tarik dan tinjauan kode. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Diff berdampingan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Buka rincian permintaan perubahan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 114. Pemeriksaan wajib

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/pemeriksaan_wajib`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pemeriksaan wajib. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Komentar baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Saring pemeriksaan wajib**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 115. Konflik penggabungan

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/konflik_penggabungan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian konflik penggabungan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Status pemeriksaan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Perbarui konflik penggabungan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 116. Gabungkan perubahan

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/gabungkan_perubahan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk gabungkan perubahan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Riwayat tinjauan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Ekspor atau salin rujukan gabungkan perubahan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 117. Batalkan penggabungan

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/batalkan_penggabungan`.
- **Tujuan fungsi:** Halaman ini menyajikan batalkan penggabungan dengan data yang sesuai ruang kerja permintaan tarik dan tinjauan kode. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Diff berdampingan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Buka rincian batalkan penggabungan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 118. Riwayat penggabungan

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/riwayat_penggabungan`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola riwayat penggabungan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Komentar baris; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Saring riwayat penggabungan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 119. Komit permintaan tarik

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/komit_permintaan_tarik`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian komit permintaan tarik berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Status pemeriksaan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Perbarui komit permintaan tarik**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 120. Templat permintaan tarik

- **Alamat:** `pb://permintaan_tarik_dan_tinjauan_kode/templat_permintaan_tarik`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk templat permintaan tarik. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kepala menampilkan cabang asal dan tujuan; tab Percakapan, Commit, Berkas berubah, Pemeriksaan; diff dua kolom dengan komentar sebaris. Komponen khusus halaman: Riwayat tinjauan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Buat permintaan tarik, Minta tinjauan, Setujui, Minta perubahan, Gabungkan. Tindakan khusus halaman: **Ekspor atau salin rujukan templat permintaan tarik**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih cabang → bandingkan → minta tinjauan → selesaikan komentar → periksa status → gabungkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Blokir penggabungan bila pemeriksaan wajib gagal atau konflik belum selesai. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 7. Proyek dan Pengelolaan Pekerjaan — 20 tampilan

**Tujuan kelompok:** Papan, tabel, peta jalan, item, prioritas, dan otomasi pekerjaan.

**Pola tata letak kelompok:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab.

**Kontrak tombol kelompok:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan.

**Validasi dan keadaan:** Validasi bidang wajib, tanggal, status, dan hubungan item. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 121. Semua proyek

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/semua_proyek`.
- **Tujuan fungsi:** Halaman ini menyajikan semua proyek dengan data yang sesuai ruang kerja proyek dan pengelolaan pekerjaan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Kolom status; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Buka rincian semua proyek**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 122. Papan proyek

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/papan_proyek`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola papan proyek. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Kartu item; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Saring papan proyek**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 123. Tampilan tabel

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/tampilan_tabel`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian tampilan tabel berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Bidang khusus; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Perbarui tampilan tabel**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 124. Peta jalan

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/peta_jalan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk peta jalan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Panel kemajuan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Ekspor atau salin rujukan peta jalan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 125. Tampilan kalender

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/tampilan_kalender`.
- **Tujuan fungsi:** Halaman ini menyajikan tampilan kalender dengan data yang sesuai ruang kerja proyek dan pengelolaan pekerjaan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Kolom status; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Buka rincian tampilan kalender**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 126. Tampilan daftar

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/tampilan_daftar`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola tampilan daftar. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Kartu item; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Saring tampilan daftar**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 127. Item proyek

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/item_proyek`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian item proyek berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Bidang khusus; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Perbarui item proyek**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 128. Buat item

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/buat_item`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk buat item. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Panel kemajuan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Ekspor atau salin rujukan buat item**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 129. Bidang khusus

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/bidang_khusus`.
- **Tujuan fungsi:** Halaman ini menyajikan bidang khusus dengan data yang sesuai ruang kerja proyek dan pengelolaan pekerjaan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Kolom status; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Buka rincian bidang khusus**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 130. Status pekerjaan

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/status_pekerjaan`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola status pekerjaan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Kartu item; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Saring status pekerjaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 131. Prioritas pekerjaan

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/prioritas_pekerjaan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian prioritas pekerjaan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Bidang khusus; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Perbarui prioritas pekerjaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 132. Penanggung jawab

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/penanggung_jawab`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk penanggung jawab. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Panel kemajuan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Ekspor atau salin rujukan penanggung jawab**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 133. Tenggat waktu

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/tenggat_waktu`.
- **Tujuan fungsi:** Halaman ini menyajikan tenggat waktu dengan data yang sesuai ruang kerja proyek dan pengelolaan pekerjaan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Kolom status; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Buka rincian tenggat waktu**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 134. Hubungan item

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/hubungan_item`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola hubungan item. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Kartu item; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Saring hubungan item**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 135. Filter proyek

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/filter_proyek`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian filter proyek berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Bidang khusus; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Perbarui filter proyek**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 136. Simpan tampilan

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/simpan_tampilan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk simpan tampilan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Panel kemajuan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Ekspor atau salin rujukan simpan tampilan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 137. Otomasi proyek

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/otomasi_proyek`.
- **Tujuan fungsi:** Halaman ini menyajikan otomasi proyek dengan data yang sesuai ruang kerja proyek dan pengelolaan pekerjaan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Kolom status; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Buka rincian otomasi proyek**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 138. Kemajuan proyek

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/kemajuan_proyek`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola kemajuan proyek. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Kartu item; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Saring kemajuan proyek**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 139. Laporan proyek

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/laporan_proyek`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian laporan proyek berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Bidang khusus; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Perbarui laporan proyek**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 140. Arsip proyek

- **Alamat:** `pb://proyek_dan_pengelolaan_pekerjaan/arsip_proyek`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk arsip proyek. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Bilah tampilan untuk Papan/Tabel/Peta jalan; area kerja berkolom; panel detail item di sisi kanan; penyaring status dan penanggung jawab. Komponen khusus halaman: Panel kemajuan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tambah item, Ubah status, Atur prioritas, Tetapkan tenggat, Simpan tampilan. Tindakan khusus halaman: **Ekspor atau salin rujukan arsip proyek**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buat item → isi bidang → pindahkan antarstatus → simpan perubahan dan pantau kemajuan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi bidang wajib, tanggal, status, dan hubungan item. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 8. Diskusi dan Kolaborasi — 20 tampilan

**Tujuan kelompok:** Percakapan, tanya jawab, pengumuman, polling, dan moderasi.

**Pola tata letak kelompok:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi.

**Kontrak tombol kelompok:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar.

**Validasi dan keadaan:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 141. Semua diskusi

- **Alamat:** `pb://diskusi_dan_kolaborasi/semua_diskusi`.
- **Tujuan fungsi:** Halaman ini menyajikan semua diskusi dengan data yang sesuai ruang kerja diskusi dan kolaborasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Kategori; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Buka rincian semua diskusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 142. Pengumuman

- **Alamat:** `pb://diskusi_dan_kolaborasi/pengumuman`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pengumuman. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Balasan bertingkat; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Saring pengumuman**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 143. Tanya jawab

- **Alamat:** `pb://diskusi_dan_kolaborasi/tanya_jawab`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian tanya jawab berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Reaksi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Perbarui tanya jawab**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 144. Ide dan usulan

- **Alamat:** `pb://diskusi_dan_kolaborasi/ide_dan_usulan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk ide dan usulan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Moderasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Ekspor atau salin rujukan ide dan usulan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 145. Polling

- **Alamat:** `pb://diskusi_dan_kolaborasi/polling`.
- **Tujuan fungsi:** Halaman ini menyajikan polling dengan data yang sesuai ruang kerja diskusi dan kolaborasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Kategori; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Buka rincian polling**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 146. Diskusi umum

- **Alamat:** `pb://diskusi_dan_kolaborasi/diskusi_umum`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola diskusi umum. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Balasan bertingkat; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Saring diskusi umum**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 147. Kategori diskusi

- **Alamat:** `pb://diskusi_dan_kolaborasi/kategori_diskusi`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian kategori diskusi berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Reaksi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Perbarui kategori diskusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 148. Diskusi diikuti

- **Alamat:** `pb://diskusi_dan_kolaborasi/diskusi_diikuti`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk diskusi diikuti. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Moderasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Ekspor atau salin rujukan diskusi diikuti**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 149. Diskusi disematkan

- **Alamat:** `pb://diskusi_dan_kolaborasi/diskusi_disematkan`.
- **Tujuan fungsi:** Halaman ini menyajikan diskusi disematkan dengan data yang sesuai ruang kerja diskusi dan kolaborasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Kategori; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Buka rincian diskusi disematkan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 150. Jawaban diterima

- **Alamat:** `pb://diskusi_dan_kolaborasi/jawaban_diterima`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola jawaban diterima. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Balasan bertingkat; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Saring jawaban diterima**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 151. Komentar diskusi

- **Alamat:** `pb://diskusi_dan_kolaborasi/komentar_diskusi`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian komentar diskusi berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Reaksi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Perbarui komentar diskusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 152. Reaksi diskusi

- **Alamat:** `pb://diskusi_dan_kolaborasi/reaksi_diskusi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk reaksi diskusi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Moderasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Ekspor atau salin rujukan reaksi diskusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 153. Buat diskusi

- **Alamat:** `pb://diskusi_dan_kolaborasi/buat_diskusi`.
- **Tujuan fungsi:** Halaman ini menyajikan buat diskusi dengan data yang sesuai ruang kerja diskusi dan kolaborasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Kategori; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Buka rincian buat diskusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 154. Penyunting diskusi

- **Alamat:** `pb://diskusi_dan_kolaborasi/penyunting_diskusi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola penyunting diskusi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Balasan bertingkat; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Saring penyunting diskusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 155. Pencarian diskusi

- **Alamat:** `pb://diskusi_dan_kolaborasi/pencarian_diskusi`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pencarian diskusi berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Reaksi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Perbarui pencarian diskusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 156. Moderasi diskusi

- **Alamat:** `pb://diskusi_dan_kolaborasi/moderasi_diskusi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk moderasi diskusi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Moderasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Ekspor atau salin rujukan moderasi diskusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 157. Laporan diskusi

- **Alamat:** `pb://diskusi_dan_kolaborasi/laporan_diskusi`.
- **Tujuan fungsi:** Halaman ini menyajikan laporan diskusi dengan data yang sesuai ruang kerja diskusi dan kolaborasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Kategori; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Buka rincian laporan diskusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 158. Pengaturan kategori

- **Alamat:** `pb://diskusi_dan_kolaborasi/pengaturan_kategori`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pengaturan kategori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Balasan bertingkat; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Saring pengaturan kategori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 159. Pengaturan partisipasi

- **Alamat:** `pb://diskusi_dan_kolaborasi/pengaturan_partisipasi`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pengaturan partisipasi berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Reaksi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Perbarui pengaturan partisipasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 160. Riwayat diskusi

- **Alamat:** `pb://diskusi_dan_kolaborasi/riwayat_diskusi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk riwayat diskusi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar topik dengan kategori dan aktivitas; panel percakapan berisi isi, jawaban, komentar, dan tindakan moderasi. Komponen khusus halaman: Moderasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Diskusi baru, Balas, Reaksi, Sematkan, Tandai jawaban, Laporkan. Tindakan khusus halaman: **Ekspor atau salin rujukan riwayat diskusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih kategori → tulis topik → terbitkan → kelola jawaban dan komentar. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Terapkan batas isi, sanitasi teks, dan hak moderasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 9. Dokumentasi dan Wiki — 20 tampilan

**Tujuan kelompok:** Halaman pengetahuan, panduan, revisi, dan pencarian dokumentasi.

**Pola tata letak kelompok:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau.

**Kontrak tombol kelompok:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi.

**Validasi dan keadaan:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 161. Beranda dokumentasi

- **Alamat:** `pb://dokumentasi_dan_wiki/beranda_dokumentasi`.
- **Tujuan fungsi:** Halaman ini menyajikan beranda dokumentasi dengan data yang sesuai ruang kerja dokumentasi dan wiki. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Daftar isi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Buka rincian beranda dokumentasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 162. Semua halaman

- **Alamat:** `pb://dokumentasi_dan_wiki/semua_halaman`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola semua halaman. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Editor teks; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Saring semua halaman**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 163. Halaman kategori

- **Alamat:** `pb://dokumentasi_dan_wiki/halaman_kategori`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian halaman kategori berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Pratinjau; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Perbarui halaman kategori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 164. Halaman populer

- **Alamat:** `pb://dokumentasi_dan_wiki/halaman_populer`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk halaman populer. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Riwayat revisi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Ekspor atau salin rujukan halaman populer**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 165. Halaman terbaru

- **Alamat:** `pb://dokumentasi_dan_wiki/halaman_terbaru`.
- **Tujuan fungsi:** Halaman ini menyajikan halaman terbaru dengan data yang sesuai ruang kerja dokumentasi dan wiki. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Daftar isi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Buka rincian halaman terbaru**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 166. Halaman diikuti

- **Alamat:** `pb://dokumentasi_dan_wiki/halaman_diikuti`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola halaman diikuti. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Editor teks; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Saring halaman diikuti**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 167. Buat halaman

- **Alamat:** `pb://dokumentasi_dan_wiki/buat_halaman`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian buat halaman berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Pratinjau; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Perbarui buat halaman**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 168. Penyunting halaman

- **Alamat:** `pb://dokumentasi_dan_wiki/penyunting_halaman`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk penyunting halaman. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Riwayat revisi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Ekspor atau salin rujukan penyunting halaman**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 169. Pratinjau halaman

- **Alamat:** `pb://dokumentasi_dan_wiki/pratinjau_halaman`.
- **Tujuan fungsi:** Halaman ini menyajikan pratinjau halaman dengan data yang sesuai ruang kerja dokumentasi dan wiki. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Daftar isi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Buka rincian pratinjau halaman**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 170. Daftar isi

- **Alamat:** `pb://dokumentasi_dan_wiki/daftar_isi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola daftar isi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Editor teks; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Saring daftar isi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 171. Riwayat revisi

- **Alamat:** `pb://dokumentasi_dan_wiki/riwayat_revisi`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian riwayat revisi berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Pratinjau; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Perbarui riwayat revisi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 172. Bandingkan revisi

- **Alamat:** `pb://dokumentasi_dan_wiki/bandingkan_revisi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk bandingkan revisi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Riwayat revisi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Ekspor atau salin rujukan bandingkan revisi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 173. Pulihkan revisi

- **Alamat:** `pb://dokumentasi_dan_wiki/pulihkan_revisi`.
- **Tujuan fungsi:** Halaman ini menyajikan pulihkan revisi dengan data yang sesuai ruang kerja dokumentasi dan wiki. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Daftar isi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Buka rincian pulihkan revisi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 174. Pencarian dokumentasi

- **Alamat:** `pb://dokumentasi_dan_wiki/pencarian_dokumentasi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pencarian dokumentasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Editor teks; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Saring pencarian dokumentasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 175. Panduan penggunaan

- **Alamat:** `pb://dokumentasi_dan_wiki/panduan_penggunaan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian panduan penggunaan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Pratinjau; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Perbarui panduan penggunaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 176. Referensi sistem

- **Alamat:** `pb://dokumentasi_dan_wiki/referensi_sistem`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk referensi sistem. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Riwayat revisi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Ekspor atau salin rujukan referensi sistem**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 177. Lampiran dokumen

- **Alamat:** `pb://dokumentasi_dan_wiki/lampiran_dokumen`.
- **Tujuan fungsi:** Halaman ini menyajikan lampiran dokumen dengan data yang sesuai ruang kerja dokumentasi dan wiki. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Daftar isi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Buka rincian lampiran dokumen**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 178. Tautan internal

- **Alamat:** `pb://dokumentasi_dan_wiki/tautan_internal`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola tautan internal. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Editor teks; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Saring tautan internal**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 179. Pengaturan wiki

- **Alamat:** `pb://dokumentasi_dan_wiki/pengaturan_wiki`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pengaturan wiki berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Pratinjau; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Perbarui pengaturan wiki**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 180. Izin dokumentasi

- **Alamat:** `pb://dokumentasi_dan_wiki/izin_dokumentasi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk izin dokumentasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel navigasi halaman di kiri; isi dokumen di tengah; daftar isi dan metadata revisi di kanan; editor dengan pratinjau. Komponen khusus halaman: Riwayat revisi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Halaman baru, Sunting, Pratinjau, Simpan revisi, Pulihkan revisi. Tindakan khusus halaman: **Ekspor atau salin rujukan izin dokumentasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih ruang dokumentasi → buka halaman → sunting → pratinjau → terbitkan revisi. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Judul wajib, tautan diperiksa, dan perubahan disimpan sebagai revisi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 10. Tindakan dan Pembangunan — 20 tampilan

**Tujuan kelompok:** Alur kerja, pelaksanaan, log, pekerjaan, artefak, dan lingkungan penerapan.

**Pola tata letak kelompok:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah.

**Kontrak tombol kelompok:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil.

**Validasi dan keadaan:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 181. Semua alur kerja

- **Alamat:** `pb://tindakan_dan_pembangunan/semua_alur_kerja`.
- **Tujuan fungsi:** Halaman ini menyajikan semua alur kerja dengan data yang sesuai ruang kerja tindakan dan pembangunan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Diagram alur; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Buka rincian semua alur kerja**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 182. Alur kerja aktif

- **Alamat:** `pb://tindakan_dan_pembangunan/alur_kerja_aktif`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola alur kerja aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Keluaran langkah; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Saring alur kerja aktif**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 183. Alur kerja nonaktif

- **Alamat:** `pb://tindakan_dan_pembangunan/alur_kerja_nonaktif`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian alur kerja nonaktif berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Log waktu nyata; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Perbarui alur kerja nonaktif**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 184. Jalankan alur kerja

- **Alamat:** `pb://tindakan_dan_pembangunan/jalankan_alur_kerja`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk jalankan alur kerja. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Artefak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Ekspor atau salin rujukan jalankan alur kerja**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 185. Riwayat pelaksanaan

- **Alamat:** `pb://tindakan_dan_pembangunan/riwayat_pelaksanaan`.
- **Tujuan fungsi:** Halaman ini menyajikan riwayat pelaksanaan dengan data yang sesuai ruang kerja tindakan dan pembangunan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Diagram alur; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Buka rincian riwayat pelaksanaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 186. Pelaksanaan gagal

- **Alamat:** `pb://tindakan_dan_pembangunan/pelaksanaan_gagal`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pelaksanaan gagal. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Keluaran langkah; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Saring pelaksanaan gagal**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 187. Pelaksanaan berhasil

- **Alamat:** `pb://tindakan_dan_pembangunan/pelaksanaan_berhasil`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pelaksanaan berhasil berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Log waktu nyata; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Perbarui pelaksanaan berhasil**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 188. Rincian pelaksanaan

- **Alamat:** `pb://tindakan_dan_pembangunan/rincian_pelaksanaan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk rincian pelaksanaan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Artefak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Ekspor atau salin rujukan rincian pelaksanaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 189. Daftar pekerjaan

- **Alamat:** `pb://tindakan_dan_pembangunan/daftar_pekerjaan`.
- **Tujuan fungsi:** Halaman ini menyajikan daftar pekerjaan dengan data yang sesuai ruang kerja tindakan dan pembangunan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Diagram alur; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Buka rincian daftar pekerjaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 190. Rincian langkah

- **Alamat:** `pb://tindakan_dan_pembangunan/rincian_langkah`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola rincian langkah. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Keluaran langkah; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Saring rincian langkah**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 191. Log konsol

- **Alamat:** `pb://tindakan_dan_pembangunan/log_konsol`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian log konsol berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Log waktu nyata; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Perbarui log konsol**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 192. Artefak pembangunan

- **Alamat:** `pb://tindakan_dan_pembangunan/artefak_pembangunan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk artefak pembangunan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Artefak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Ekspor atau salin rujukan artefak pembangunan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 193. Lingkungan penerapan

- **Alamat:** `pb://tindakan_dan_pembangunan/lingkungan_penerapan`.
- **Tujuan fungsi:** Halaman ini menyajikan lingkungan penerapan dengan data yang sesuai ruang kerja tindakan dan pembangunan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Diagram alur; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Buka rincian lingkungan penerapan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 194. Persetujuan penerapan

- **Alamat:** `pb://tindakan_dan_pembangunan/persetujuan_penerapan`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola persetujuan penerapan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Keluaran langkah; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Saring persetujuan penerapan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 195. Variabel lingkungan

- **Alamat:** `pb://tindakan_dan_pembangunan/variabel_lingkungan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian variabel lingkungan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Log waktu nyata; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Perbarui variabel lingkungan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 196. Rahasia tindakan

- **Alamat:** `pb://tindakan_dan_pembangunan/rahasia_tindakan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk rahasia tindakan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Artefak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Ekspor atau salin rujukan rahasia tindakan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 197. Cache pembangunan

- **Alamat:** `pb://tindakan_dan_pembangunan/cache_pembangunan`.
- **Tujuan fungsi:** Halaman ini menyajikan cache pembangunan dengan data yang sesuai ruang kerja tindakan dan pembangunan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Diagram alur; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Buka rincian cache pembangunan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 198. Pemicu otomatis

- **Alamat:** `pb://tindakan_dan_pembangunan/pemicu_otomatis`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pemicu otomatis. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Keluaran langkah; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Saring pemicu otomatis**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 199. Pengaturan tindakan

- **Alamat:** `pb://tindakan_dan_pembangunan/pengaturan_tindakan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pengaturan tindakan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Log waktu nyata; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Perbarui pengaturan tindakan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 200. Pemantauan pembangunan

- **Alamat:** `pb://tindakan_dan_pembangunan/pemantauan_pembangunan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk pemantauan pembangunan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar alur kerja di sisi kiri; panel status pelaksanaan; diagram pekerjaan dan langkah; log konsol di panel bawah. Komponen khusus halaman: Artefak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Jalankan, Batalkan, Buka log, Unduh artefak, Atur lingkungan. Tindakan khusus halaman: **Ekspor atau salin rujukan pemantauan pembangunan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih alur → periksa pemicu dan izin → jalankan → pantau pekerjaan → simpan hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tampilkan kegagalan langkah, durasi, kode keluar, dan pembatasan rahasia. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 11. Keamanan dan Dependensi — 20 tampilan

**Tujuan kelompok:** Peringatan, dependensi, pemindaian, kebijakan, dan pelaporan kerentanan.

**Pola tata letak kelompok:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan.

**Kontrak tombol kelompok:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang.

**Validasi dan keadaan:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 201. Ikhtisar keamanan

- **Alamat:** `pb://keamanan_dan_dependensi/ikhtisar_keamanan`.
- **Tujuan fungsi:** Halaman ini menyajikan ikhtisar keamanan dengan data yang sesuai ruang kerja keamanan dan dependensi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Tingkat risiko; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Buka rincian ikhtisar keamanan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 202. Pemberitahuan keamanan

- **Alamat:** `pb://keamanan_dan_dependensi/pemberitahuan_keamanan`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pemberitahuan keamanan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Lokasi temuan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Saring pemberitahuan keamanan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 203. Peringatan dependensi

- **Alamat:** `pb://keamanan_dan_dependensi/peringatan_dependensi`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian peringatan dependensi berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Rekomendasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Perbarui peringatan dependensi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 204. Grafik dependensi

- **Alamat:** `pb://keamanan_dan_dependensi/grafik_dependensi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk grafik dependensi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Status remediasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Ekspor atau salin rujukan grafik dependensi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 205. Daftar dependensi

- **Alamat:** `pb://keamanan_dan_dependensi/daftar_dependensi`.
- **Tujuan fungsi:** Halaman ini menyajikan daftar dependensi dengan data yang sesuai ruang kerja keamanan dan dependensi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Tingkat risiko; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Buka rincian daftar dependensi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 206. Pembaruan dependensi

- **Alamat:** `pb://keamanan_dan_dependensi/pembaruan_dependensi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pembaruan dependensi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Lokasi temuan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Saring pembaruan dependensi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 207. Pemindaian kode

- **Alamat:** `pb://keamanan_dan_dependensi/pemindaian_kode`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pemindaian kode berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Rekomendasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Perbarui pemindaian kode**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 208. Temuan kode

- **Alamat:** `pb://keamanan_dan_dependensi/temuan_kode`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk temuan kode. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Status remediasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Ekspor atau salin rujukan temuan kode**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 209. Pemindaian rahasia

- **Alamat:** `pb://keamanan_dan_dependensi/pemindaian_rahasia`.
- **Tujuan fungsi:** Halaman ini menyajikan pemindaian rahasia dengan data yang sesuai ruang kerja keamanan dan dependensi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Tingkat risiko; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Buka rincian pemindaian rahasia**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 210. Rahasia terdeteksi

- **Alamat:** `pb://keamanan_dan_dependensi/rahasia_terdeteksi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola rahasia terdeteksi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Lokasi temuan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Saring rahasia terdeteksi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 211. Kebijakan keamanan

- **Alamat:** `pb://keamanan_dan_dependensi/kebijakan_keamanan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian kebijakan keamanan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Rekomendasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Perbarui kebijakan keamanan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 212. Pelaporan kerentanan

- **Alamat:** `pb://keamanan_dan_dependensi/pelaporan_kerentanan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk pelaporan kerentanan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Status remediasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Ekspor atau salin rujukan pelaporan kerentanan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 213. Pemberitahuan privat

- **Alamat:** `pb://keamanan_dan_dependensi/pemberitahuan_privat`.
- **Tujuan fungsi:** Halaman ini menyajikan pemberitahuan privat dengan data yang sesuai ruang kerja keamanan dan dependensi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Tingkat risiko; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Buka rincian pemberitahuan privat**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 214. Tinjauan izin

- **Alamat:** `pb://keamanan_dan_dependensi/tinjauan_izin`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola tinjauan izin. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Lokasi temuan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Saring tinjauan izin**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 215. Audit keamanan

- **Alamat:** `pb://keamanan_dan_dependensi/audit_keamanan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian audit keamanan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Rekomendasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Perbarui audit keamanan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 216. Risiko repositori

- **Alamat:** `pb://keamanan_dan_dependensi/risiko_repositori`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk risiko repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Status remediasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Ekspor atau salin rujukan risiko repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 217. Status perbaikan

- **Alamat:** `pb://keamanan_dan_dependensi/status_perbaikan`.
- **Tujuan fungsi:** Halaman ini menyajikan status perbaikan dengan data yang sesuai ruang kerja keamanan dan dependensi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Tingkat risiko; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Buka rincian status perbaikan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 218. Pengecualian keamanan

- **Alamat:** `pb://keamanan_dan_dependensi/pengecualian_keamanan`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pengecualian keamanan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Lokasi temuan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Saring pengecualian keamanan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 219. Ekspor temuan

- **Alamat:** `pb://keamanan_dan_dependensi/ekspor_temuan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian ekspor temuan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Rekomendasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Perbarui ekspor temuan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 220. Pengaturan keamanan

- **Alamat:** `pb://keamanan_dan_dependensi/pengaturan_keamanan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk pengaturan keamanan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Dasbor tingkat risiko; daftar temuan yang dapat disaring; panel temuan berisi lokasi, dampak, rekomendasi, dan status perbaikan. Komponen khusus halaman: Status remediasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Tinjau, Tandai selesai, Buat pembaruan, Abaikan dengan alasan, Ekspor. Tindakan khusus halaman: **Ekspor atau salin rujukan pengaturan keamanan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih temuan → periksa bukti → tetapkan penanggung jawab → perbaiki → verifikasi ulang. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasiakan rincian sensitif; catat alasan pengabaian dan jejak audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 12. Wawasan dan Lalu Lintas — 20 tampilan

**Tujuan kelompok:** Kontribusi, aktivitas, kunjungan, klon, rujukan, dan tren.

**Pola tata letak kelompok:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala.

**Kontrak tombol kelompok:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil.

**Validasi dan keadaan:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 221. Ikhtisar wawasan

- **Alamat:** `pb://wawasan_dan_lalu_lintas/ikhtisar_wawasan`.
- **Tujuan fungsi:** Halaman ini menyajikan ikhtisar wawasan dengan data yang sesuai ruang kerja wawasan dan lalu lintas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Grafik periode; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Buka rincian ikhtisar wawasan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 222. Grafik kontribusi

- **Alamat:** `pb://wawasan_dan_lalu_lintas/grafik_kontribusi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola grafik kontribusi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Kartu metrik; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Saring grafik kontribusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 223. Daftar kontributor

- **Alamat:** `pb://wawasan_dan_lalu_lintas/daftar_kontributor`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian daftar kontributor berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Tabel sumber; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Perbarui daftar kontributor**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 224. Aktivitas commit

- **Alamat:** `pb://wawasan_dan_lalu_lintas/aktivitas_commit`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk aktivitas commit. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Ekspor data; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Ekspor atau salin rujukan aktivitas commit**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 225. Frekuensi kode

- **Alamat:** `pb://wawasan_dan_lalu_lintas/frekuensi_kode`.
- **Tujuan fungsi:** Halaman ini menyajikan frekuensi kode dengan data yang sesuai ruang kerja wawasan dan lalu lintas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Grafik periode; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Buka rincian frekuensi kode**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 226. Jaringan repositori

- **Alamat:** `pb://wawasan_dan_lalu_lintas/jaringan_repositori`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola jaringan repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Kartu metrik; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Saring jaringan repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 227. Grafik fork

- **Alamat:** `pb://wawasan_dan_lalu_lintas/grafik_fork`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian grafik fork berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Tabel sumber; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Perbarui grafik fork**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 228. Ringkasan trafik

- **Alamat:** `pb://wawasan_dan_lalu_lintas/ringkasan_trafik`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk ringkasan trafik. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Ekspor data; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Ekspor atau salin rujukan ringkasan trafik**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 229. Pengunjung repositori

- **Alamat:** `pb://wawasan_dan_lalu_lintas/pengunjung_repositori`.
- **Tujuan fungsi:** Halaman ini menyajikan pengunjung repositori dengan data yang sesuai ruang kerja wawasan dan lalu lintas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Grafik periode; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Buka rincian pengunjung repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 230. Klon repositori

- **Alamat:** `pb://wawasan_dan_lalu_lintas/klon_repositori`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola klon repositori. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Kartu metrik; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Saring klon repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 231. Situs perujuk

- **Alamat:** `pb://wawasan_dan_lalu_lintas/situs_perujuk`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian situs perujuk berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Tabel sumber; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Perbarui situs perujuk**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 232. Konten populer

- **Alamat:** `pb://wawasan_dan_lalu_lintas/konten_populer`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk konten populer. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Ekspor data; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Ekspor atau salin rujukan konten populer**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 233. Rentang analitik

- **Alamat:** `pb://wawasan_dan_lalu_lintas/rentang_analitik`.
- **Tujuan fungsi:** Halaman ini menyajikan rentang analitik dengan data yang sesuai ruang kerja wawasan dan lalu lintas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Grafik periode; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Buka rincian rentang analitik**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 234. Perbandingan periode

- **Alamat:** `pb://wawasan_dan_lalu_lintas/perbandingan_periode`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola perbandingan periode. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Kartu metrik; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Saring perbandingan periode**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 235. Aktivitas organisasi

- **Alamat:** `pb://wawasan_dan_lalu_lintas/aktivitas_organisasi`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian aktivitas organisasi berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Tabel sumber; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Perbarui aktivitas organisasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 236. Tren kontribusi

- **Alamat:** `pb://wawasan_dan_lalu_lintas/tren_kontribusi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk tren kontribusi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Ekspor data; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Ekspor atau salin rujukan tren kontribusi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 237. Waktu respons

- **Alamat:** `pb://wawasan_dan_lalu_lintas/waktu_respons`.
- **Tujuan fungsi:** Halaman ini menyajikan waktu respons dengan data yang sesuai ruang kerja wawasan dan lalu lintas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Grafik periode; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Buka rincian waktu respons**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 238. Kinerja pembangunan

- **Alamat:** `pb://wawasan_dan_lalu_lintas/kinerja_pembangunan`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola kinerja pembangunan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Kartu metrik; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Saring kinerja pembangunan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 239. Ekspor analitik

- **Alamat:** `pb://wawasan_dan_lalu_lintas/ekspor_analitik`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian ekspor analitik berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Tabel sumber; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Perbarui ekspor analitik**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 240. Pengaturan wawasan

- **Alamat:** `pb://wawasan_dan_lalu_lintas/pengaturan_wawasan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk pengaturan wawasan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Kartu metrik di bagian atas; grafik waktu di tengah; tabel sumber trafik dan konten populer di bawah; rentang tanggal di kepala. Komponen khusus halaman: Ekspor data; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Ubah rentang, Saring, Bandingkan, Ekspor, Muat ulang. Tindakan khusus halaman: **Ekspor atau salin rujukan pengaturan wawasan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih periode → ambil agregat → tampilkan grafik dan tabel → ekspor hasil. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Tandai periode tanpa data dan jelaskan batas retensi analitik. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 13. Organisasi dan Tim — 20 tampilan

**Tujuan kelompok:** Anggota, tim, peran, akses repositori, dan audit organisasi.

**Pola tata letak kelompok:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping.

**Kontrak tombol kelompok:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit.

**Validasi dan keadaan:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 241. Dasbor organisasi

- **Alamat:** `pb://organisasi_dan_tim/dasbor_organisasi`.
- **Tujuan fungsi:** Halaman ini menyajikan dasbor organisasi dengan data yang sesuai ruang kerja organisasi dan tim. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Daftar anggota; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Buka rincian dasbor organisasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 242. Profil organisasi

- **Alamat:** `pb://organisasi_dan_tim/profil_organisasi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola profil organisasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Matriks izin; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Saring profil organisasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 243. Semua anggota

- **Alamat:** `pb://organisasi_dan_tim/semua_anggota`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian semua anggota berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Panel tim; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Perbarui semua anggota**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 244. Undang anggota

- **Alamat:** `pb://organisasi_dan_tim/undang_anggota`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk undang anggota. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Jejak audit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Ekspor atau salin rujukan undang anggota**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 245. Permintaan bergabung

- **Alamat:** `pb://organisasi_dan_tim/permintaan_bergabung`.
- **Tujuan fungsi:** Halaman ini menyajikan permintaan bergabung dengan data yang sesuai ruang kerja organisasi dan tim. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Daftar anggota; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Buka rincian permintaan bergabung**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 246. Pemilik organisasi

- **Alamat:** `pb://organisasi_dan_tim/pemilik_organisasi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pemilik organisasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Matriks izin; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Saring pemilik organisasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 247. Semua tim

- **Alamat:** `pb://organisasi_dan_tim/semua_tim`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian semua tim berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Panel tim; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Perbarui semua tim**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 248. Buat tim

- **Alamat:** `pb://organisasi_dan_tim/buat_tim`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk buat tim. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Jejak audit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Ekspor atau salin rujukan buat tim**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 249. Anggota tim

- **Alamat:** `pb://organisasi_dan_tim/anggota_tim`.
- **Tujuan fungsi:** Halaman ini menyajikan anggota tim dengan data yang sesuai ruang kerja organisasi dan tim. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Daftar anggota; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Buka rincian anggota tim**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 250. Subtim

- **Alamat:** `pb://organisasi_dan_tim/subtim`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola subtim. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Matriks izin; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Saring subtim**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 251. Repositori tim

- **Alamat:** `pb://organisasi_dan_tim/repositori_tim`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian repositori tim berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Panel tim; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Perbarui repositori tim**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 252. Izin tim

- **Alamat:** `pb://organisasi_dan_tim/izin_tim`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk izin tim. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Jejak audit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Ekspor atau salin rujukan izin tim**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 253. Peran organisasi

- **Alamat:** `pb://organisasi_dan_tim/peran_organisasi`.
- **Tujuan fungsi:** Halaman ini menyajikan peran organisasi dengan data yang sesuai ruang kerja organisasi dan tim. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Daftar anggota; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Buka rincian peran organisasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 254. Matriks akses

- **Alamat:** `pb://organisasi_dan_tim/matriks_akses`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola matriks akses. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Matriks izin; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Saring matriks akses**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 255. Audit organisasi

- **Alamat:** `pb://organisasi_dan_tim/audit_organisasi`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian audit organisasi berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Panel tim; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Perbarui audit organisasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 256. Kebijakan organisasi

- **Alamat:** `pb://organisasi_dan_tim/kebijakan_organisasi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk kebijakan organisasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Jejak audit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Ekspor atau salin rujukan kebijakan organisasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 257. Aturan anggota

- **Alamat:** `pb://organisasi_dan_tim/aturan_anggota`.
- **Tujuan fungsi:** Halaman ini menyajikan aturan anggota dengan data yang sesuai ruang kerja organisasi dan tim. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Daftar anggota; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Buka rincian aturan anggota**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 258. Transfer kepemilikan

- **Alamat:** `pb://organisasi_dan_tim/transfer_kepemilikan`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola transfer kepemilikan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Matriks izin; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Saring transfer kepemilikan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 259. Penghapusan anggota

- **Alamat:** `pb://organisasi_dan_tim/penghapusan_anggota`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian penghapusan anggota berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Panel tim; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Perbarui penghapusan anggota**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 260. Pengaturan organisasi

- **Alamat:** `pb://organisasi_dan_tim/pengaturan_organisasi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk pengaturan organisasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi organisasi; tabel anggota/tim; panel detail keanggotaan; matriks peran dan akses pada panel samping. Komponen khusus halaman: Jejak audit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Undang anggota, Buat tim, Ubah peran, Atur akses, Cabut akses. Tindakan khusus halaman: **Ekspor atau salin rujukan pengaturan organisasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih organisasi → periksa hak pengelola → ubah anggota/peran → catat audit. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Cegah pencabutan akses pemilik terakhir dan validasi kewenangan. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 14. Integrasi dan Aplikasi — 20 tampilan

**Tujuan kelompok:** Aplikasi terpasang, webhook, API, token, ekstensi, dan konektor.

**Pola tata letak kelompok:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir.

**Kontrak tombol kelompok:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau.

**Validasi dan keadaan:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 261. Aplikasi terpasang

- **Alamat:** `pb://integrasi_dan_aplikasi/aplikasi_terpasang`.
- **Tujuan fungsi:** Halaman ini menyajikan aplikasi terpasang dengan data yang sesuai ruang kerja integrasi dan aplikasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Cakupan akses; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Buka rincian aplikasi terpasang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 262. Direktori aplikasi

- **Alamat:** `pb://integrasi_dan_aplikasi/direktori_aplikasi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola direktori aplikasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Status koneksi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Saring direktori aplikasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 263. Rincian aplikasi

- **Alamat:** `pb://integrasi_dan_aplikasi/rincian_aplikasi`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian rincian aplikasi berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Konfigurasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Perbarui rincian aplikasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 264. Izin aplikasi

- **Alamat:** `pb://integrasi_dan_aplikasi/izin_aplikasi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk izin aplikasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Log integrasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Ekspor atau salin rujukan izin aplikasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 265. Aplikasi OAuth

- **Alamat:** `pb://integrasi_dan_aplikasi/aplikasi_oauth`.
- **Tujuan fungsi:** Halaman ini menyajikan aplikasi oauth dengan data yang sesuai ruang kerja integrasi dan aplikasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Cakupan akses; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Buka rincian aplikasi oauth**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 266. Webhook

- **Alamat:** `pb://integrasi_dan_aplikasi/webhook`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola webhook. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Status koneksi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Saring webhook**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 267. Kunci penerapan

- **Alamat:** `pb://integrasi_dan_aplikasi/kunci_penerapan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian kunci penerapan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Konfigurasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Perbarui kunci penerapan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 268. Token akses

- **Alamat:** `pb://integrasi_dan_aplikasi/token_akses`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk token akses. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Log integrasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Ekspor atau salin rujukan token akses**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 269. Pengelolaan API

- **Alamat:** `pb://integrasi_dan_aplikasi/pengelolaan_api`.
- **Tujuan fungsi:** Halaman ini menyajikan pengelolaan api dengan data yang sesuai ruang kerja integrasi dan aplikasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Cakupan akses; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Buka rincian pengelolaan api**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 270. Dokumentasi API

- **Alamat:** `pb://integrasi_dan_aplikasi/dokumentasi_api`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola dokumentasi api. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Status koneksi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Saring dokumentasi api**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 271. Konektor eksternal

- **Alamat:** `pb://integrasi_dan_aplikasi/konektor_eksternal`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian konektor eksternal berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Konfigurasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Perbarui konektor eksternal**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 272. Ekstensi internal

- **Alamat:** `pb://integrasi_dan_aplikasi/ekstensi_internal`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk ekstensi internal. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Log integrasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Ekspor atau salin rujukan ekstensi internal**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 273. Uji koneksi

- **Alamat:** `pb://integrasi_dan_aplikasi/uji_koneksi`.
- **Tujuan fungsi:** Halaman ini menyajikan uji koneksi dengan data yang sesuai ruang kerja integrasi dan aplikasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Cakupan akses; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Buka rincian uji koneksi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 274. Riwayat integrasi

- **Alamat:** `pb://integrasi_dan_aplikasi/riwayat_integrasi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola riwayat integrasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Status koneksi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Saring riwayat integrasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 275. Log webhook

- **Alamat:** `pb://integrasi_dan_aplikasi/log_webhook`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian log webhook berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Konfigurasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Perbarui log webhook**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 276. Cakupan otorisasi

- **Alamat:** `pb://integrasi_dan_aplikasi/cakupan_otorisasi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk cakupan otorisasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Log integrasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Ekspor atau salin rujukan cakupan otorisasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 277. Putar ulang rahasia

- **Alamat:** `pb://integrasi_dan_aplikasi/putar_ulang_rahasia`.
- **Tujuan fungsi:** Halaman ini menyajikan putar ulang rahasia dengan data yang sesuai ruang kerja integrasi dan aplikasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Cakupan akses; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Buka rincian putar ulang rahasia**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 278. Putuskan integrasi

- **Alamat:** `pb://integrasi_dan_aplikasi/putuskan_integrasi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola putuskan integrasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Status koneksi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Saring putuskan integrasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 279. Pengaturan aplikasi

- **Alamat:** `pb://integrasi_dan_aplikasi/pengaturan_aplikasi`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pengaturan aplikasi berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Konfigurasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Perbarui pengaturan aplikasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 280. Audit integrasi

- **Alamat:** `pb://integrasi_dan_aplikasi/audit_integrasi`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk audit integrasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Daftar integrasi dengan status koneksi; panel konfigurasi menampilkan izin, cakupan, alamat, dan aktivitas terakhir. Komponen khusus halaman: Log integrasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Hubungkan, Konfigurasi, Uji koneksi, Putuskan, Putar ulang rahasia. Tindakan khusus halaman: **Ekspor atau salin rujukan audit integrasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih konektor → tinjau cakupan → otorisasi → uji → aktifkan dan pantau. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Rahasia tidak ditampilkan ulang; validasi alamat tujuan dan cakupan izin. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 15. Profil, Akun, dan Identitas — 20 tampilan

**Tujuan kelompok:** Profil publik, preferensi akun, autentikasi, sesi, dan identitas.

**Pola tata letak kelompok:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses.

**Kontrak tombol kelompok:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan.

**Validasi dan keadaan:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 281. Profil publik

- **Alamat:** `pb://profil_akun_dan_identitas/profil_publik`.
- **Tujuan fungsi:** Halaman ini menyajikan profil publik dengan data yang sesuai ruang kerja profil, akun, dan identitas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Formulir identitas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Buka rincian profil publik**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 282. Sunting profil

- **Alamat:** `pb://profil_akun_dan_identitas/sunting_profil`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola sunting profil. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Kontrol keamanan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Saring sunting profil**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 283. Avatar akun

- **Alamat:** `pb://profil_akun_dan_identitas/avatar_akun`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian avatar akun berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Daftar sesi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Perbarui avatar akun**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 284. Nama tampilan

- **Alamat:** `pb://profil_akun_dan_identitas/nama_tampilan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk nama tampilan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Riwayat perubahan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Ekspor atau salin rujukan nama tampilan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 285. Nama pengguna

- **Alamat:** `pb://profil_akun_dan_identitas/nama_pengguna`.
- **Tujuan fungsi:** Halaman ini menyajikan nama pengguna dengan data yang sesuai ruang kerja profil, akun, dan identitas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Formulir identitas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Buka rincian nama pengguna**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 286. Alamat surel

- **Alamat:** `pb://profil_akun_dan_identitas/alamat_surel`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola alamat surel. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Kontrol keamanan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Saring alamat surel**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 287. Preferensi bahasa

- **Alamat:** `pb://profil_akun_dan_identitas/preferensi_bahasa`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian preferensi bahasa berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Daftar sesi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Perbarui preferensi bahasa**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 288. Preferensi tampilan

- **Alamat:** `pb://profil_akun_dan_identitas/preferensi_tampilan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk preferensi tampilan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Riwayat perubahan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Ekspor atau salin rujukan preferensi tampilan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 289. Pemberitahuan akun

- **Alamat:** `pb://profil_akun_dan_identitas/pemberitahuan_akun`.
- **Tujuan fungsi:** Halaman ini menyajikan pemberitahuan akun dengan data yang sesuai ruang kerja profil, akun, dan identitas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Formulir identitas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Buka rincian pemberitahuan akun**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 290. Autentikasi dua faktor

- **Alamat:** `pb://profil_akun_dan_identitas/autentikasi_dua_faktor`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola autentikasi dua faktor. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Kontrol keamanan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Saring autentikasi dua faktor**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 291. Kunci akses

- **Alamat:** `pb://profil_akun_dan_identitas/kunci_akses`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian kunci akses berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Daftar sesi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Perbarui kunci akses**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 292. Kunci SSH

- **Alamat:** `pb://profil_akun_dan_identitas/kunci_ssh`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk kunci ssh. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Riwayat perubahan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Ekspor atau salin rujukan kunci ssh**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 293. Kunci penandatanganan

- **Alamat:** `pb://profil_akun_dan_identitas/kunci_penandatanganan`.
- **Tujuan fungsi:** Halaman ini menyajikan kunci penandatanganan dengan data yang sesuai ruang kerja profil, akun, dan identitas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Formulir identitas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Buka rincian kunci penandatanganan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 294. Sesi aktif

- **Alamat:** `pb://profil_akun_dan_identitas/sesi_aktif`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola sesi aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Kontrol keamanan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Saring sesi aktif**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 295. Riwayat masuk

- **Alamat:** `pb://profil_akun_dan_identitas/riwayat_masuk`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian riwayat masuk berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Daftar sesi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Perbarui riwayat masuk**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 296. Perangkat terhubung

- **Alamat:** `pb://profil_akun_dan_identitas/perangkat_terhubung`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk perangkat terhubung. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Riwayat perubahan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Ekspor atau salin rujukan perangkat terhubung**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 297. Aplikasi berizin

- **Alamat:** `pb://profil_akun_dan_identitas/aplikasi_berizin`.
- **Tujuan fungsi:** Halaman ini menyajikan aplikasi berizin dengan data yang sesuai ruang kerja profil, akun, dan identitas. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Formulir identitas; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Buka rincian aplikasi berizin**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 298. Data akun

- **Alamat:** `pb://profil_akun_dan_identitas/data_akun`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola data akun. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Kontrol keamanan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Saring data akun**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 299. Ekspor akun

- **Alamat:** `pb://profil_akun_dan_identitas/ekspor_akun`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian ekspor akun berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Daftar sesi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Perbarui ekspor akun**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 300. Penonaktifan akun

- **Alamat:** `pb://profil_akun_dan_identitas/penonaktifan_akun`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk penonaktifan akun. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Panel profil dengan avatar dan identitas; tab informasi publik, preferensi, keamanan, sesi, dan akses. Komponen khusus halaman: Riwayat perubahan; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Sunting profil, Unggah avatar, Simpan, Aktifkan verifikasi, Akhiri sesi. Tindakan khusus halaman: **Ekspor atau salin rujukan penonaktifan akun**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Buka bagian akun → ubah nilai → validasi → simpan → konfirmasi perubahan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Validasi format alamat, nama pengguna, gambar, dan faktor autentikasi. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## 16. Pengaturan dan Administrasi — 20 tampilan

**Tujuan kelompok:** Konfigurasi repositori, aturan, domain, publikasi, dan siklus hidup.

**Pola tata letak kelompok:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan.

**Kontrak tombol kelompok:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Setiap tombol harus memiliki tindakan nyata, umpan balik, dan pemeriksaan izin.

**Alur kelompok:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan.

**Validasi dan keadaan:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Jika data kosong, tampilkan penjelasan dan tindakan yang relevan; jika layanan gagal, tampilkan penyebab dan tombol coba lagi.

### 301. Pengaturan umum

- **Alamat:** `pb://pengaturan_dan_administrasi/pengaturan_umum`.
- **Tujuan fungsi:** Halaman ini menyajikan pengaturan umum dengan data yang sesuai ruang kerja pengaturan dan administrasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Formulir konfigurasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Buka rincian pengaturan umum**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 302. Nama dan deskripsi

- **Alamat:** `pb://pengaturan_dan_administrasi/nama_dan_deskripsi`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola nama dan deskripsi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Pratinjau dampak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Saring nama dan deskripsi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 303. Visibilitas bawaan

- **Alamat:** `pb://pengaturan_dan_administrasi/visibilitas_bawaan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian visibilitas bawaan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Konfirmasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Perbarui visibilitas bawaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 304. Cabang bawaan

- **Alamat:** `pb://pengaturan_dan_administrasi/cabang_bawaan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk cabang bawaan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Jejak audit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Ekspor atau salin rujukan cabang bawaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 305. Aturan repositori

- **Alamat:** `pb://pengaturan_dan_administrasi/aturan_repositori`.
- **Tujuan fungsi:** Halaman ini menyajikan aturan repositori dengan data yang sesuai ruang kerja pengaturan dan administrasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Formulir konfigurasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Buka rincian aturan repositori**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 306. Perlindungan cabang

- **Alamat:** `pb://pengaturan_dan_administrasi/perlindungan_cabang`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola perlindungan cabang. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Pratinjau dampak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Saring perlindungan cabang**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 307. Kolaborator

- **Alamat:** `pb://pengaturan_dan_administrasi/kolaborator`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian kolaborator berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Konfirmasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Perbarui kolaborator**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 308. Peran dan izin

- **Alamat:** `pb://pengaturan_dan_administrasi/peran_dan_izin`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk peran dan izin. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Jejak audit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Ekspor atau salin rujukan peran dan izin**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 309. Webhook bawaan

- **Alamat:** `pb://pengaturan_dan_administrasi/webhook_bawaan`.
- **Tujuan fungsi:** Halaman ini menyajikan webhook bawaan dengan data yang sesuai ruang kerja pengaturan dan administrasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Formulir konfigurasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Buka rincian webhook bawaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 310. Kunci penerapan

- **Alamat:** `pb://pengaturan_dan_administrasi/kunci_penerapan`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola kunci penerapan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Pratinjau dampak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Saring kunci penerapan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 311. Pengaturan tindakan

- **Alamat:** `pb://pengaturan_dan_administrasi/pengaturan_tindakan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian pengaturan tindakan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Konfirmasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Perbarui pengaturan tindakan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 312. Lingkungan

- **Alamat:** `pb://pengaturan_dan_administrasi/lingkungan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk lingkungan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Jejak audit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Ekspor atau salin rujukan lingkungan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 313. Halaman publikasi

- **Alamat:** `pb://pengaturan_dan_administrasi/halaman_publikasi`.
- **Tujuan fungsi:** Halaman ini menyajikan halaman publikasi dengan data yang sesuai ruang kerja pengaturan dan administrasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Formulir konfigurasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Buka rincian halaman publikasi**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 314. Domain khusus

- **Alamat:** `pb://pengaturan_dan_administrasi/domain_khusus`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola domain khusus. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Pratinjau dampak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Saring domain khusus**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 315. Sertifikat HTTPS

- **Alamat:** `pb://pengaturan_dan_administrasi/sertifikat_https`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian sertifikat https berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Konfirmasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Perbarui sertifikat https**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 316. Kebijakan keamanan

- **Alamat:** `pb://pengaturan_dan_administrasi/kebijakan_keamanan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk kebijakan keamanan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Jejak audit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Ekspor atau salin rujukan kebijakan keamanan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 317. Akses akun

- **Alamat:** `pb://pengaturan_dan_administrasi/akses_akun`.
- **Tujuan fungsi:** Halaman ini menyajikan akses akun dengan data yang sesuai ruang kerja pengaturan dan administrasi. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Formulir konfigurasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Buka rincian akses akun**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 318. Pemberitahuan sistem

- **Alamat:** `pb://pengaturan_dan_administrasi/pemberitahuan_sistem`.
- **Tujuan fungsi:** Halaman ini memungkinkan pengguna menelusuri, memeriksa, dan mengelola pemberitahuan sistem. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Pratinjau dampak; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Saring pemberitahuan sistem**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 319. Penagihan dan penggunaan

- **Alamat:** `pb://pengaturan_dan_administrasi/penagihan_dan_penggunaan`.
- **Tujuan fungsi:** Halaman ini menampilkan status dan rincian penagihan dan penggunaan berdasarkan repositori atau akun aktif. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Konfirmasi; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Perbarui penagihan dan penggunaan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

### 320. Audit dan pemulihan

- **Alamat:** `pb://pengaturan_dan_administrasi/audit_dan_pemulihan`.
- **Tujuan fungsi:** Halaman ini menyediakan alur tindakan terukur untuk audit dan pemulihan. Pengguna dapat melihat nilai terkini, membuka satu objek, dan kembali ke daftar tanpa kehilangan filter aktif.
- **Tata letak:** Navigasi pengaturan bertingkat; panel formulir terkelompok; panel ringkasan dampak dan riwayat perubahan. Komponen khusus halaman: Jejak audit; judul dan jejak lokasi selalu terlihat saat menggulir.
- **Tombol dan tindakan:** Simpan, Uji konfigurasi, Terapkan, Batalkan, Pulihkan bawaan. Tindakan khusus halaman: **Ekspor atau salin rujukan audit dan pemulihan**; hasilnya memperbarui panel terkait dan mencatat aktivitas bila operasi mengubah data.
- **Alur interaksi:** Pilih pengaturan → muat nilai saat ini → ubah → validasi → tinjau dampak → terapkan. Pada halaman ini, objek yang dipilih ditampilkan pada panel rincian dengan metadata, sumber, status, dan tautan tindakan.
- **Validasi:** Perubahan berisiko memerlukan konfirmasi eksplisit dan catatan audit. Terapkan pemeriksaan khusus pada masukan halaman, cegah pengiriman ganda, dan tampilkan pesan kesalahan di dekat bidang yang bermasalah.
- **Keadaan antarmuka:** Muat dengan indikator kerangka; keadaan kosong berisi penjelasan dan tindakan pertama; keadaan gagal menyediakan coba lagi; keadaan berhasil menampilkan konfirmasi dan waktu pembaruan.

## Standar mutu penerapan

1. Tidak ada tombol tanpa pengendali.
2. Tidak ada tautan internal yang mengarah ke merek atau jalur GitHub sebagai pengganti alamat internal PB; tautan sumber eksternal diberi penanda jelas.
3. Semua formulir memiliki label, validasi, dan ringkasan kesalahan.
4. Semua operasi tulis harus memeriksa autentikasi, izin, versi data, dan konfirmasi sesuai risiko.
5. Tindakan hapus, transfer, publikasi, dan perubahan keamanan memiliki konfirmasi eksplisit.
6. Semua tabel mendukung keadaan kosong, pemuatan, kesalahan, penyaringan, dan paginasi bila jumlah data besar.
7. Semua panel dapat digunakan dengan papan ketik dan pembaca layar.
8. Tidak membuat alur GitHub Actions baru; pembangunan dan publikasi mengikuti konfigurasi cabang yang sudah digunakan.
9. Nama folder dan berkas baru menggunakan Bahasa Indonesia, garis bawah bila diperlukan, tanpa angka pada nama folder/berkas.
10. Rancangan ini adalah kontrak rinci untuk 320 tampilan; koneksi layanan yang membutuhkan kredensial atau hak istimewa harus diuji terhadap layanan aktif sebelum dinyatakan operasional.

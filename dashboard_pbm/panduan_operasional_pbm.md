# Panduan Operasional PBM

## √ Tujuan

Dokumen ini menjadi acuan penggunaan dan pengembangan pusat administrasi Pusat Belanja Media.

## Susunan inti

- `indeks.html` adalah halaman utama marketplace.
- `indeks_administrasi.html` adalah gerbang menu administrasi.
- `inti_administrasi_pbm.js` menyediakan interaksi bersama lintas halaman.
- `tampilan_administrasi_pbm.css` menyediakan gaya administrasi putih dan biru.
- `interaksi_pusat_pbm.js` menyediakan interaksi katalog dan keranjang pada halaman utama.
- `aset/tampilan_marketplace.css` menyimpan aturan tampilan marketplace bersama.

## Kelompok modul

1. Manajemen utama untuk ringkasan, pemantauan, dan pemberitahuan.
2. Manajemen pengguna untuk daftar, pendaftaran, status, dan hak akses.
3. Manajemen penjual untuk toko, verifikasi, kinerja, dan kemitraan.
4. Manajemen produk untuk katalog, kategori, peninjauan, dan persediaan.
5. Manajemen pesanan untuk daftar, pemrosesan, pembatalan, dan pengembalian.
6. Keuangan untuk transaksi, biaya, rekonsiliasi, saldo, dan pencairan.
7. Pengiriman dan logistik untuk tarif, kurir, daftar, dan pelacakan.
8. Pemasaran untuk kampanye, kupon, loyalitas, dan program promosi.
9. Layanan pelanggan untuk bantuan, keluhan, sengketa, dan riwayat layanan.
10. Analitik dan laporan untuk penjualan, pengguna, operasional, dan ekspor.
11. Konten dan tampilan untuk informasi, banner, materi visual, dan susunan.
12. Sistem dan keamanan untuk pemantauan, integrasi, keamanan, dan riwayat.
13. Pengaturan marketplace untuk identitas, ketentuan, bahasa, dan pengaturan umum.
14. Wilayah administrasi untuk struktur wilayah dan cakupan layanan.

## Fungsi antarmuka bersama

- Bilah pusat kendali ditambahkan pada halaman administrasi.
- Pencarian menyaring kartu dan bagian yang terlihat pada halaman aktif.
- Tombol cetak membuka fasilitas cetak peramban.
- Jejak halaman menunjukkan konteks halaman yang sedang dibuka.
- Tabel dapat diurutkan dengan memilih judul kolom.
- Kolom formulir wajib diperiksa sebelum formulir dikirim.
- Pesan status memberi umpan balik pada interaksi tertentu.
- Tampilan menyesuaikan layar komputer, tablet, dan telepon.
- Preferensi gerak minim dihormati oleh aturan tampilan.

## Prinsip pemeliharaan

- Pertahankan file lama yang masih berfungsi.
- Tambahkan modul baru tanpa menghapus data wilayah yang sudah tersedia.
- Gunakan nama file dan folder yang jelas dengan pemisah garis bawah.
- Gunakan teks antarmuka berbahasa Indonesia.
- Gunakan aksen putih dan biru secara konsisten.
- Periksa jalur relatif aset setelah memindahkan halaman.
- Hindari menyimpan kata sandi atau rahasia di berkas sisi klien.
- Jangan menambahkan token akses ke kode sumber publik.
- Jangan mengaktifkan alur GitHub Actions atau Workflow untuk pemeliharaan ini.

## Batas integrasi

Fungsi antarmuka di sisi peramban tidak menggantikan layanan server.
Data keranjang contoh disimpan secara lokal pada peramban pengguna.
Masuk, pendaftaran, hak akses, dan sesi aman memerlukan layanan autentikasi.
Pembayaran, pencairan, stok, dan pesanan nyata memerlukan API serta basis data.
Pengiriman nyata memerlukan integrasi penyedia logistik yang sah.
Ekspor laporan nyata harus mengambil data tervalidasi dari sumber server.
Jangan menampilkan data contoh sebagai transaksi yang telah terjadi.

## Pemeriksaan sebelum penerbitan

1. Buka halaman utama marketplace.
2. Buka halaman administrasi dari tautan yang tersedia.
3. Periksa setiap kelompok menu dan tautan anaknya.
4. Uji pencarian pada halaman yang memiliki kartu atau daftar.
5. Uji pengurutan pada halaman yang memiliki tabel.
6. Uji validasi kolom wajib pada formulir.
7. Periksa tampilan telepon dan desktop.
8. Periksa konsol peramban untuk kesalahan pemuatan berkas.
9. Pastikan aset menggunakan jalur relatif yang benar.
10. Pastikan integrasi server telah diuji sebelum transaksi nyata digunakan.

## Acuan perubahan

Setiap pengembangan berikutnya perlu memperbarui dokumen ini.
Catat nama modul, berkas yang disentuh, dan fungsi yang ditambahkan.
Uji perubahan pada cabang kerja sebelum penerbitan.
Pertahankan riwayat commit agar perubahan dapat ditinjau.

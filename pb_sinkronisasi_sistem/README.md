# PB AUTO SINKRONISASI √

Pusat pemantauan repositori untuk akun planetbintang pada cabang io.

## Berkas

- PB_AUTO_SINKRONISASI.html: halaman pusat kendali.
- PB_AUTO_SINKRONISASI.css: aksen putih dan biru.
- PB_AUTO_SINKRONISASI.js: koneksi GitHub, pemantauan, sidik pohon berkas, filter dan status.
- README.md: petunjuk penggunaan dan batas operasional.

## Penggunaan

1. Buka halaman PB_AUTO_SINKRONISASI.html melalui GitHub Pages.
2. Masukkan token GitHub milik akun planetbintang.
3. Berikan izin metadata baca dan isi repositori baca.
4. Tekan Hubungkan GitHub.
5. Pemantauan berjalan setiap 90 detik selama halaman tetap terbuka.
6. Perubahan cabang ditandai untuk ditinjau.
7. Impor isi lengkap menggunakan PB File Manager pada halaman utama.

## Keselamatan

- Token disimpan pada sessionStorage, bukan di dalam kode atau repositori.
- Tidak ada berkas repositori yang dihapus atau ditimpa oleh pemantauan.
- Impor dan pengiriman isi memakai modul PB File Manager yang telah tersedia.
- Pengiriman perubahan tetap memerlukan konfirmasi pengguna.
- Pemantauan berhenti saat halaman ditutup; browser statis tidak menyediakan proses latar belakang permanen.
- Repositori privat hanya terlihat jika token memiliki izin yang sesuai.
- Tidak memakai GitHub Actions, Workflow, atau Copilot.

## Arsitektur

PB AUTO SINKRONISASI menginventarisasi semua repositori yang dapat diakses akun, memeriksa pohon berkas pada cabang utama masing-masing, menghitung jumlah berkas dan menyimpan sidik perubahan lokal. Modul ini tidak menyamakan seluruh isi kode lintas repositori karena setiap repositori memiliki fungsi, cabang, dan struktur berbeda. Konflik harus diperiksa sebelum perubahan kode diterapkan.

## Pemeliharaan

Pertahankan berkas lama. Tambahkan adaptor khusus apabila ada sistem repositori yang membutuhkan aturan sinkronisasi berbeda. Jangan menyimpan token dalam JSON, HTML, CSS, JavaScript, atau dokumentasi.

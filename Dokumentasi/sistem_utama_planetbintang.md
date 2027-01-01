# SISTEM UTAMA PLANETBINTANG

## Kedudukan
Repositori `planetbintang/planetbintang.com` pada cabang `io` menjadi pusat antarmuka utama PLANETBINTANG. Beranda repositori menyajikan portal sistem utama, bukan lagi langsung membuka editor PBKI.

## Susunan sistem
- `index.html` menjadi titik masuk portal utama.
- `Sistem_Utama/sistem_utama.js` mengatur navigasi, pencarian internal, modal, dan pengelolaan antarmuka.
- `Sumber_Daya/Tampilan/sistem_utama.css` mengatur tampilan portal utama.
- `Aplikasi/PBKI/index.html` mempertahankan ruang kerja PBKI sebagai aplikasi internal.
- `Komponen_Situs/komponen_antarmuka.js` dan `Mesin_Pembangunan/mesin_pbki.js` tetap digunakan oleh aplikasi PBKI.
- `√PB` dipertahankan sebagai ruang sistem PB yang telah ada.

## Fungsi yang aktif pada antarmuka
- Beranda sistem utama.
- Navigasi samping untuk Beranda, Aplikasi, PBKI, Dokumentasi, dan Pengaturan.
- Menu RILE Manager untuk melihat status komponen antarmuka.
- Direktori aplikasi internal.
- Pencarian jalur internal menggunakan awalan `pb://`.
- Modal aplikasi dengan PBKI dimuat di dalam wadah PlanetBintang.
- Pemberitahuan status pada antarmuka.
- Penyimpanan riwayat pencarian pada penyimpanan lokal peramban.

## Batas integrasi saat ini
Antarmuka portal dan navigasi internal telah diaktifkan. PBKI tetap berjalan sebagai aplikasi sisi peramban. Peladen, basis data jarak jauh, autentikasi, pendaftaran pengguna, pencarian web umum, dan layanan eksternal belum terhubung karena repositori ini belum menyediakan alamat layanan, skema, maupun kredensial yang diperlukan. Tombol Registrasi dan Masuk memberi status yang jelas dan tidak membuat klaim bahwa akun telah dibuat atau diverifikasi.

## Ketentuan pemeliharaan
- Pertahankan kode dan fitur lama selama tidak ada persetujuan untuk menghapusnya.
- Jangan membuat GitHub Actions workflow baru untuk pembangunan atau publikasi.
- Terapkan perubahan hanya pada repositori `planetbintang/planetbintang.com`.
- Gunakan penamaan folder dan berkas berbahasa Indonesia, pemisah garis bawah bila diperlukan, dan tanpa penomoran nama.
- Periksa setiap integrasi sebelum menyatakan layanan aktif.

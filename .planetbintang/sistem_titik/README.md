# SISTEM TITIK PLANETBINTANG

Sistem ini menyediakan pemetaan identitas akar, alamat PB, dan operasi aritmetika biner.

## Struktur
- `mesin_titik.js`: mesin inti mandiri.
- `konfigurasi_titik.reic`: ketentuan identitas dan keamanan.
- `penghubung_protokol.js`: integrasi kompatibilitas dengan Protokol PB.
- `uji_sistem_titik.js`: pengujian otomatis.
- `../../:/sistem_titik/`: antarmuka ruang titik dua.

## Pemuatan
Halaman utama memuat mesin titik setelah mesin inti yang telah ada. Penghubung kompatibilitas dimuat sesudah mesin titik. Kode lama tidak diganti.

## API
- `window.PBTitik.uraikanAlamat(alamat)`
- `window.PBTitik.biner.tambah(a, b)`
- `window.PBTitik.biner.kurang(a, b)`
- `window.PBTitik.biner.kali(a, b)`
- `window.PBTitik.biner.bagi(a, b)`
- `window.PBTitik.periksa()`

## Batas
Mesin berjalan di peramban. Integrasi domain memerlukan DNS dan konfigurasi hosting yang sesuai. GitHub Pages tidak menyediakan eksekusi backend atau protokol jaringan khusus hanya dengan membuat direktori.

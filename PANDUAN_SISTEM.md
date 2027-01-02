# Sistem ruang nama titik dua PlanetBintang

Direktori ini menjadi ruang dokumentasi dan pemetaan layanan bertanda titik dua. Direktori ini tidak menggantikan protokol URL standar dan tidak mengubah perilaku GitHub Pages.

## Identitas inti

- `:` adalah simbol pemisah konseptual untuk skema, otoritas, dan jalur.
- `pb://` adalah skema aplikasi internal PlanetBintang.
- `pb://planetbintang` menunjuk akar situs GitHub Pages.
- `pb://planetbintang.github.io` menunjuk akar situs GitHub Pages.
- `pb://planetbintang.com` dan `pb://com.planetbintang` menunjuk akar domain PlanetBintang.

## Mesin pelaksana

Mesin resolusi tunggal berada di `.planetbintang/inti/mesin_resolusi_identitas.js`. Gunakan API `PBResolusi.alamat.uraikan(alamat)` untuk memvalidasi dan menguraikan alamat. Jangan membuat pemetaan alias tandingan di direktori ini.

## Keamanan

Resolver hanya menerima host yang terdaftar. Jalur dinormalisasi dan traversal `..` ditolak. Skema web yang didukung adalah HTTPS dan HTTP; produksi sebaiknya memakai HTTPS. Skema `pb://` memerlukan integrasi aplikasi atau pendaftaran pengendali protokol pada sistem operasi agar dapat dibuka langsung.

## Pengujian

Jalankan `node .planetbintang/inti/uji_penerapan.js` dari akar repositori. Jalankan pemeriksa kapasitas secara terpisah dengan `node .planetbintang/inti/pemeriksa_kapasitas.js`.

# PROTOKOL PB

Direktori ini berisi konfigurasi dan mesin integrasi Protokol PlanetBintang.

- `konfigurasi_pb.reic`: aturan, lapisan, status awal, dan batas operasi.
- `mesin_protokol_pb.js`: mesin inti sisi peramban dan antarmuka `window.PB`.

Mesin dipanggil dari halaman utama setelah kode antarmuka lama. Seluruh API bersifat lokal pada halaman; layanan eksternal, penyimpanan pusat, autentikasi, dan AI tetap memerlukan backend yang aman.

Repositori: `planetbintang/planetbintang.github.io`
Cabang: `io`

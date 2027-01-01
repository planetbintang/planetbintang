# Protokol PB PlanetBintang

## Alamat utama
- Alamat PB: `pb://planetbintang.github.io`
- Alamat web resmi: `https://planetbintang.github.io/`
- Halaman pengarah: `https://planetbintang.github.io/protokol_pb/`

## Format alamat
- Beranda: `pb://planetbintang.github.io`
- Direktori: `pb://planetbintang.github.io/galeri`
- Direktori bertingkat: `pb://planetbintang.github.io/perpustakaan/arsip`

## Cara kerja
Halaman pengarah memvalidasi nama host agar hanya `planetbintang.github.io` yang diterima, lalu mengubah skema PB menjadi alamat HTTPS. Jalur, parameter kueri, dan fragmen dipertahankan. Jalur tujuan harus tersedia pada situs GitHub Pages.

## Batasan peramban
Skema khusus `pb://` tidak dapat didaftarkan oleh API penangan protokol web standar. API tersebut membatasi skema khusus dengan awalan `web+`; karena itu halaman menyediakan pendaftaran `web+pb:` jika didukung peramban. Alamat `pb://` tetap dapat ditempelkan pada kolom pengarah PB. Pendaftaran memerlukan persetujuan pengguna dan dukungan peramban.

## Keamanan
Pengarah hanya menerima host resmi, menolak kredensial dan port, serta tidak menjalankan perintah dari parameter alamat. Protokol ini hanya melakukan navigasi; bukan jalur autentikasi, bukan API backend, dan bukan pengganti HTTPS.

## Berkas
- `index.html`: antarmuka pengarah.
- `pengarah.js`: validasi alamat, konversi tujuan, dan pendaftaran `web+pb`.

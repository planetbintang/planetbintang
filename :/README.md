# SISTEM PROTOKOL PB

Pusat implementasi protokol alamat PlanetBintang. Menghubungkan identitas repositori, GitHub Pages, domain, dan skema pb://.

Alamat yang dikenali:
- pb://planetbintang
- pb://planetbintang/planetbintang.github.io
- pb://planetbintang.github.io
- pb://planetbintang.com
- pb://com.planetbintang
- https://planetbintang.github.io
- https://planetbintang.com

Pemetaan: pemilik planetbintang; repositori planetbintang.github.io; Pages https://planetbintang.github.io; domain utama https://planetbintang.com; domain terbalik com.planetbintang.

Berkas inti: index.html (antarmuka), inti.js (pengurai, pemetaan, validasi, operasi biner), gaya.css (tampilan).

Catatan: pb:// diimplementasikan sebagai protokol tingkat aplikasi di peramban. Pendaftaran sebagai penangan URL sistem operasi memerlukan konfigurasi browser atau aplikasi terpasang. Git tidak dapat menyimpan direktori bernama titik tunggal; representasinya berada di .planetbintang/.

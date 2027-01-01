# Service Control Center — PlanetBintang .L

Antarmuka: `./service-control-center.html` (HTML, CSS, JavaScript). Pusat integrasi: `./service-control-center.html`.

- Navigasi antarmenu menggunakan jalur relatif `./`.
- Mode demo menyimpan status pada localStorage browser.
- Status dan metrik demo bukan kondisi host server sebenarnya.
- Operasi nyata memerlukan backend HTTPS terautentikasi dengan validasi izin, audit log, dan pembatasan aksi per layanan.
- Jangan menaruh token atau password server dalam JavaScript publik.

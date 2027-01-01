# Startup Order Configuration — PlanetBintang .L

Antarmuka: `./startup-order-configuration.html` (HTML, CSS, JavaScript). Pusat integrasi: `./service-control-center.html`.

- Navigasi antarmenu menggunakan jalur relatif `./`.
- Mode demo menyimpan preferensi/status pada localStorage browser.
- Status demo bukan kondisi host server sebenarnya.
- Operasi nyata memerlukan backend HTTPS terautentikasi, validasi izin, audit log, dan pembatasan aksi.
- Jangan menaruh token atau password server dalam JavaScript publik.

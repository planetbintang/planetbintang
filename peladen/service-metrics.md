# Service Metrics — PlanetBintang .L

Antarmuka: `./service-metrics.html` (HTML, CSS, JavaScript). Pusat integrasi: `./service-control-center.html`.

- Navigasi antarmenu menggunakan jalur relatif `./`.
- Metrik lokal demo disimpan pada localStorage browser.
- CPU, memori, port, PID, dan status yang tampil dalam mode demo bukan pengukuran host server sebenarnya.
- Pengukuran nyata memerlukan backend HTTPS terautentikasi, validasi izin, audit log, dan pembatasan akses.
- Jangan menaruh token atau password server dalam JavaScript publik.

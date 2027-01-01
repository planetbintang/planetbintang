# Queues — PlanetBintang SMTP

Queue refresh, retention, maximum queue size, live queue metrics and purge operations.

- `./queues.html` berisi HTML, CSS, dan JavaScript.
- Navigasi enam menu menggunakan jalur relatif `./`.
- Konfigurasi lokal disimpan di browser.

## Backend API
- `POST /smtp/test` — tes SMTP dijalankan backend.
- `GET /smtp/queues` — mengembalikan `size`, `deferred`, `bounced`.
- `POST /smtp/queues/purge` — body `{"confirm":true}`; backend harus memverifikasi admin dan mencatat audit.

## Keamanan
GitHub Pages tidak dapat membuka koneksi SMTP TCP. Gunakan backend HTTPS terpisah dan simpan password/API secret hanya di server atau secret manager. Terapkan autentikasi admin, validasi, rate limit, dan audit log. Jangan menaruh kredensial di HTML, JavaScript, atau repository.
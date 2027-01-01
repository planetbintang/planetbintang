# Inbound — PlanetBintang SMTP

Accepted recipient domains, inbound size limits, spam filtering and catch-all routing.

## Implementasi
- `./inbound.html` berisi HTML, CSS, dan JavaScript.
- Navigasi enam menu terhubung dengan jalur relatif `./`.
- Konfigurasi disimpan pada localStorage browser.
- Atur Backend API base URL pada SMTP Settings.

## Endpoint backend
- `POST /smtp/test` — backend melakukan tes SMTP sebenarnya.
- `GET /smtp/queues` — mengembalikan `size`, `deferred`, `bounced`.
- `POST /smtp/queues/purge` — body `{"confirm":true}`; backend wajib memverifikasi admin dan mencatat audit.

## Keamanan
GitHub Pages tidak dapat membuka koneksi SMTP TCP. Gunakan backend HTTPS terpisah; simpan password SMTP dan API secret hanya di server/secret manager. Terapkan autentikasi admin, validasi, rate limit, dan audit log. Jangan menyimpan kredensial di HTML, JavaScript, atau repository.
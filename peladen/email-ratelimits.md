# Rate Limits — Host Configuration for Email Server

Concurrent connections, message rates, recipients and queue limits.

- Aplikasi: [./email-ratelimits.html](./email-ratelimits.html)
- Navigasi memakai jalur relatif `./` ke Hosts, Ports, Protocols, SSL/TLS, Authentication, dan Rate Limits.
- HTML, CSS, dan JavaScript digabung dalam file HTML.
- Fungsi: formulir, validasi, simpan localStorage, ekspor JSON.

## Integrasi dan keamanan
Halaman statis tidak dapat membuka koneksi TCP SMTP/IMAP/POP3. Uji koneksi, status live, dan penerapan konfigurasi memerlukan backend HTTPS terautentikasi. Simpan kredensial dan private key hanya di backend/secret manager.

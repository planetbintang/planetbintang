# SSL/TLS — Host Configuration for Email Server

TLS mode, minimum TLS version, certificate and key paths.

- Aplikasi: [./email-ssltls.html](./email-ssltls.html)
- Navigasi memakai jalur relatif `./` ke Hosts, Ports, Protocols, SSL/TLS, Authentication, dan Rate Limits.
- HTML, CSS, dan JavaScript digabung dalam file HTML.
- Fungsi: formulir, validasi, simpan localStorage, ekspor JSON.

## Integrasi dan keamanan
Halaman statis tidak dapat membuka koneksi TCP SMTP/IMAP/POP3. Uji koneksi, status live, dan penerapan konfigurasi memerlukan backend HTTPS terautentikasi. Simpan kredensial dan private key hanya di backend/secret manager.

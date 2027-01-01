# Ports — Host Configuration for Email Server

SMTP 25, SMTPS 465, Submission 587, IMAPS 993, POP3S 995.

- Aplikasi: [./email-ports.html](./email-ports.html)
- Navigasi memakai jalur relatif `./` ke Hosts, Ports, Protocols, SSL/TLS, Authentication, dan Rate Limits.
- HTML, CSS, dan JavaScript digabung dalam file HTML.
- Fungsi: formulir, validasi, simpan localStorage, ekspor JSON.

## Integrasi dan keamanan
Halaman statis tidak dapat membuka koneksi TCP SMTP/IMAP/POP3. Uji koneksi, status live, dan penerapan konfigurasi memerlukan backend HTTPS terautentikasi. Simpan kredensial dan private key hanya di backend/secret manager.

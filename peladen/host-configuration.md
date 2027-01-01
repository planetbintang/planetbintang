# Host Configuration for Email Server

Panel konfigurasi email server PlanetBintang dengan enam menu yang saling terhubung melalui jalur relatif `./`.

| Menu | Aplikasi | Dokumentasi |
|---|---|---|
| Hosts | [email-hosts.html](./email-hosts.html) | [email-hosts.md](./email-hosts.md) |
| Ports | [email-ports.html](./email-ports.html) | [email-ports.md](./email-ports.md) |
| Protocols | [email-protocols.html](./email-protocols.html) | [email-protocols.md](./email-protocols.md) |
| SSL/TLS | [email-ssltls.html](./email-ssltls.html) | [email-ssltls.md](./email-ssltls.md) |
| Authentication | [email-authentication.html](./email-authentication.html) | [email-authentication.md](./email-authentication.md) |
| Rate Limits | [email-ratelimits.html](./email-ratelimits.html) | [email-ratelimits.md](./email-ratelimits.md) |

Semua halaman berisi HTML, CSS, dan JavaScript dalam satu file. Fitur meliputi formulir konfigurasi, validasi sisi browser, simpan ke localStorage, dan ekspor JSON.

## Port standar
SMTP 25 · SMTPS 465 · SMTP Submission 587 · IMAPS 993 · POP3S 995.

## Batas integrasi
Halaman GitHub Pages bersifat frontend statis. Status server langsung, tes koneksi SMTP/IMAP/POP3, dan penerapan konfigurasi harus ditangani backend HTTPS terautentikasi. Browser tidak dapat membuka koneksi TCP SMTP langsung. Jangan simpan password, token, atau private key di HTML, JavaScript, maupun repository.

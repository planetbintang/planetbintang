# Email Server Management Center — PlanetBintang

Aplikasi: [./Email Server Management.html](./Email%20Server%20Management.html)

## Menu
- Dashboard
- Email Accounts
- Domains
- DNS Records
- SMTP Settings
- IP Management
- Host Configuration
- Email Queue
- Security
- Analytics
- Logs
- Settings

## Fitur
Antarmuka putih-biru responsif, navigasi 12 menu, formulir pengelolaan, pencarian akun, konfigurasi SMTP/host, antrean demo, kebijakan keamanan, analytics, log, ekspor CSV, backup dan restore JSON. Data antarmenu disimpan pada localStorage browser.

## Integrasi
Navigasi dan tautan memakai jalur relatif `./`. HTML menggabungkan HTML, CSS, dan JavaScript.

## Batasan produksi
Halaman statis tidak dapat membuat mailbox, mengubah DNS publik, mengirim email, mengelola antrean MTA, mengubah firewall, atau membaca uptime nyata. Semua itu membutuhkan backend HTTPS terautentikasi. Test SMTP hanya memeriksa format konfigurasi, bukan membuka koneksi TCP. Jangan menyimpan password atau private key produksi pada halaman statis.

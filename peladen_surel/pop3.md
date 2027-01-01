# POP3

Menu POP3 untuk PlanetBintang Email Server.

## Halaman

- UI: [./pop3.html](./pop3.html)
- Dashboard: [./index.html](./index.html)

## Fitur

- Form konfigurasi POP3.
- Simpan konfigurasi lokal melalui browser `localStorage`.
- Pemeriksaan lokal dan ekspor konfigurasi JSON.
- Quick Actions: Create Account, Add Domain, Configure DNS, Run Diagnostics, Generate Report.
- Navigasi relatif menggunakan `./`.

## Integrasi produksi

GitHub Pages hanya menyajikan frontend statis. Operasi email, DNS, SMTP, POP3, IMAP, dan daemon server memerlukan backend/API terautentikasi. Jangan menaruh password, token, atau private key di repositori publik.

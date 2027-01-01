# Scans — Vulnerability Assessment Scanner

Modul **Scans** untuk proyek `planetbintang`.

## File
- `Scans.html` — halaman mandiri berisi HTML, CSS, dan JavaScript.
- Navigasi antarmenu memakai tautan relatif `./NamaMenu.html`.

## Menu utama
Scans · Assets · Vulnerabilities · Policies · Credentials · Schedules · Reports · Compliance · Settings.

## Fitur
- Ringkasan aset dan temuan.
- Simulasi pemindaian lokal dengan target CIDR, profil, konfirmasi otorisasi, dan status.
- Tidak mengirim paket jaringan atau melakukan probing; hubungkan backend scanner yang sah untuk pemindaian nyata.

## Penyimpanan dan integrasi
- Data demo disimpan di `localStorage` browser.
- Setiap halaman dapat dibuka langsung dan saling terhubung dari folder `.L/` menggunakan `./Scans.html`.
- Tidak memerlukan library eksternal atau proses build.
- Data browser bukan database bersama; integrasikan API/backend dan autentikasi untuk penggunaan multi-user.

## Keamanan
- Gunakan hanya pada aset yang dimiliki atau telah mendapat izin tertulis.
- Pemindaian pada halaman ini bersifat simulasi frontend, bukan pemindai jaringan aktif.
- Jangan menyimpan kredensial produksi di localStorage.
- Validasi temuan dan bukti dengan scanner serta proses keamanan yang disetujui.

## Deployment
Repository: `planetbintang/pencarianutama`  
Branch: `io`  
Folder: `.L/`

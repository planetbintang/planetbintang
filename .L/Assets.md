# Assets — Vulnerability Assessment Scanner

Modul **Assets** untuk proyek `planetbintang`.

## File
- `Assets.html` — halaman mandiri berisi HTML, CSS, dan JavaScript.
- Navigasi antarmenu memakai tautan relatif `./NamaMenu.html`.

## Menu utama
Scans · Assets · Vulnerabilities · Policies · Credentials · Schedules · Reports · Compliance · Settings.

## Fitur
- Inventaris aset: tambah, cari, ekspor, dan hapus.
- Kolom nama, jenis, alamat IP/hostname, pemilik, dan status.

## Penyimpanan dan integrasi
- Data demo disimpan di `localStorage` browser.
- Setiap halaman dapat dibuka langsung dan saling terhubung dari folder `.L/` menggunakan `./Assets.html`.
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

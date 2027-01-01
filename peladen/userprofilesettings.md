# User Profile Settings

**PlanetBintang / Application System Settings**  
Path: `./userprofilesettings.html`  
Module key: `planetbintang.settings.profile`

## Tujuan
Kelola nama tampilan, email, avatar inisial, bahasa, dan zona waktu.

## Fitur
- Antarmuka responsif putih-biru dan navigasi relatif `./` ke seluruh modul pengaturan.
- Form interaktif dengan validasi dasar dan penyimpanan browser menggunakan `localStorage`.
- Status tindakan diumumkan melalui area pesan aksesibel.
- Tidak menghapus atau mengubah file lama di repository.

## Integrasi dan batas operasional
- Buka modul melalui `./userprofilesettings.html` dari direktori root `.L`.
- Data pengaturan disimpan pada browser/perangkat yang sedang digunakan; belum tersinkron otomatis ke akun/server.
- Fitur yang memerlukan database, pengiriman notifikasi, autentikasi server, API gateway, telemetry, atau penyimpanan terpusat harus dihubungkan ke endpoint backend HTTPS dengan autentikasi dan validasi server.
- API key demo dibuat di sisi browser dan bukan kredensial produksi.
- Backup JSON hanya mencakup konfigurasi `localStorage` PlanetBintang pada browser ini, bukan data server.

## Penyimpanan
Kunci utama: `planetbintang.settings.profile`.  
Role tambahan (jika berlaku): `planetbintang.settings.profile.roles`.

## Keamanan
Jangan menyimpan password, token rahasia, private key, atau kredensial database di HTML, Markdown, localStorage, atau repository publik. Gunakan secret manager/backend dan batasi izin sesuai prinsip least privilege.

## Pengembangan lanjutan
1. Tetapkan endpoint backend dan skema request/response.
2. Terapkan autentikasi, otorisasi per role, CSRF protection, rate limiting, dan audit log.
3. Tambahkan pengujian integrasi dan validasi server sebelum mengaktifkan operasi produksi.

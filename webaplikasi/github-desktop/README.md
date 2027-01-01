# GitHub Desktop — PlanetBintang WebAplikasi

Aplikasi pendamping berbasis PHP untuk desktop web `/webaplikasi/`. Ini bukan installer biner resmi GitHub Desktop dan bukan pengganti penuh aplikasi Electron. GitHub tidak merilis GitHub Desktop resmi untuk Linux; paket Linux yang tersedia dibuat komunitas. Lihat https://github.com/desktop/desktop dan https://github.com/shiftkey/desktop.

## Instalasi
1. Pastikan server menjalankan PHP 8.1+ dengan ekstensi PDO MySQL, cURL, dan MySQL/MariaDB.
2. Buat/pilih database MySQL, misalnya `webaplikasi`.
3. Buka phpMyAdmin, pilih database, lalu impor `schema.sql`.
4. Atur environment variable server: `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`, dan `GITHUB_TOKEN`.
5. Berikan token GitHub hanya izin minimum yang dibutuhkan (untuk daftar repository privat, akses metadata/repository read). Jangan masukkan token ke JavaScript, URL, atau tabel database.
6. Buka `/webaplikasi/github-desktop/`.

## Fitur yang tersedia
- Status koneksi database dan konfigurasi GitHub API.
- Sinkronisasi daftar repository yang dapat diakses akun GitHub.
- Tampilan daftar branch dan riwayat commit.
- Cache metadata ke tabel `github_repositories`, `github_branches`, dan `github_commits`.

## Catatan
Fitur commit/push/pull dan clone lokal belum diaktifkan: operasi tersebut memerlukan layanan backend Git dengan direktori kerja lokal, autentikasi yang aman, kontrol akses, dan proteksi CSRF. Aplikasi ini tidak menampilkan tombol palsu untuk operasi tersebut.

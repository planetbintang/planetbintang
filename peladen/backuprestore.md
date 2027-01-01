# Backup and Restore Manager

Aplikasi web responsif PlanetBintang .L dengan antarmuka putih-biru. HTML, CSS, dan JavaScript berada dalam satu file.

## Berkas
- `backuprestore.html` — aplikasi lengkap.
- `backuprestore.md` — dokumentasi.

## Menu
1. **Backup List** — daftar backup, detail, restore/export payload, hapus indeks, ekspor indeks.
2. **Create Backup** — Full Database, Only Files, Only Configuration; pilihan kompresi, enkripsi AES-GCM, jadwal, retensi.
3. **Restore Point Timeline** — enam titik pemulihan terbaru.
4. **Backup Destination** — Local, FTP, S3, Google Drive.
5. **Database Backup Options** — pemilih file, batas ukuran, auto-backup reminder, compression level.
6. **Verification** — checksum SHA-256.
7. **Statistics** — total backup dan ukuran penyimpanan.

## Penggunaan
1. Buka `./backuprestore.html` dari root `.L/`.
2. Pilih file melalui **File Backup Path Selector**.
3. Pilih jenis backup. Jika enkripsi aktif, masukkan passphrase.
4. Tekan **Create Backup & Download**. Arsip `.pbbackup` akan diunduh dan indeks disimpan di IndexedDB.
5. Gunakan **Details** untuk melihat checksum dan **Restore** untuk memverifikasi serta mengekspor payload pemulihan.

## Jalur relatif
Root repository: `./backuprestore.html`. Dari subfolder satu tingkat: `../backuprestore.html`.

## Batasan operasional
GitHub Pages merupakan hosting statis. Implementasi browser ini mengarsipkan file yang dipilih secara eksplisit oleh pengguna. Ia tidak dapat membaca database server, menjalankan jadwal server, mengirim file ke FTP/S3/Google Drive, atau menimpa database produksi. Tujuan eksternal dan restore langsung memerlukan backend/API terautentikasi. Pilihan destination saat ini adalah konfigurasi antarmuka, bukan transfer jaringan aktif. Jadwal backup adalah pilihan konfigurasi UI, bukan cron aktif.

Enkripsi memakai Web Crypto AES-GCM 256-bit dan PBKDF2-SHA256 250.000 iterasi. Passphrase tidak disimpan. Batas file sumber 50 MB per file. Simpan file arsip hasil unduhan di tempat aman; IndexedDB dapat terhapus ketika data browser dibersihkan.

# Backup and Restore Manager

**Path:** `./backup-restore-manager.html`  
**Module:** `.L / System Tools`  
**Version:** 1.0

## Menu

- **Backup List** — daftar arsip, tanggal, ukuran, tipe, restore, detail, download, dan delete.
- **Create Backup** — Full Database (data konfigurasi browser yang aman), Only Files, atau Only Configuration; kompresi GZIP/None; enkripsi AES-GCM; nama arsip dan retensi.
- **Restore Point Timeline** — enam titik pemulihan terbaru.
- **Backup Destination** — Local aktif; FTP, S3, dan Google Drive ditampilkan sebagai tujuan yang memerlukan backend/API.
- **Database Backup Options** — pilihan konfigurasi browser dan file yang disertakan.
- **File Backup Path Selector** — pilih beberapa file dari perangkat.
- **Verification** — SHA-256 sebelum pemulihan; pemeriksaan integritas arsip dan passphrase.
- **Backup Size Limit** — batas ukuran arsip yang dapat dipilih.
- **Auto-backup Before Update** — preferensi lokal untuk alur pembaruan.
- **Compression Level** — preferensi level kompresi.
- **Statistics** — jumlah arsip dan ukuran penyimpanan lokal.
- **Scheduled Backups** — jadwal best-effort saat halaman terbuka.

## Integrasi relatif

- Kembali ke dashboard: `./index.html`
- Halaman modul: `./backup-restore-manager.html`
- Dokumentasi: `./backup-restore-manager.md`

## Penyimpanan dan pemulihan

Arsip disimpan di IndexedDB browser pada database `pb-backup-restore-v1`. Ekspor menghasilkan berkas JSON `.pbbackup.json` yang berisi payload arsip, metadata kompresi/enkripsi, dan checksum SHA-256. GZIP memakai CompressionStream; enkripsi memakai AES-GCM dengan kunci turunan PBKDF2.

Pemulihan memeriksa checksum dan autentikasi enkripsi terlebih dahulu. Setelah persetujuan, konfigurasi yang termasuk dalam arsip ditulis kembali ke localStorage browser. Berkas lampiran disiapkan sebagai unduhan dan tidak dijalankan otomatis.

## Batasan keamanan dan operasional

- Halaman GitHub Pages bersifat statis. Modul ini **tidak** dapat membaca dump database server, direktori server, atau database privat secara langsung.
- FTP, S3, dan Google Drive memerlukan backend/API dan kredensial yang aman; tombol tujuan hanya menandai pilihan dan tidak mengirim data.
- Jadwal berjalan hanya ketika halaman terbuka dan browser mengizinkan timer. Ini bukan cron/server scheduler.
- Ekspor konfigurasi menyaring key yang namanya mengindikasikan token, secret, password, credential, auth, session, atau private key. Jangan memasukkan rahasia ke arsip.
- Full Database pada versi browser ini berarti konfigurasi browser yang aman + file pilihan pengguna, bukan backup database server.
- Uji pemulihan pada salinan data sebelum penggunaan produksi.

## Alur penggunaan

1. Pilih jenis backup dan file yang akan disertakan.
2. Tentukan kompresi dan aktifkan enkripsi dengan passphrase kuat bila diperlukan.
3. Tekan **Create Backup** dan simpan hasil unduhan di lokasi terpisah.
4. Untuk restore, pilih arsip atau gunakan tombol Restore pada daftar.
5. Periksa checksum, masukkan passphrase jika diminta, lalu setujui pemulihan konfigurasi.
6. Gunakan **Apply retention** untuk menghapus arsip lokal yang melewati masa retensi.

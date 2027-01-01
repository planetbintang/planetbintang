# Backup & Recovery — Planet Bintang

**Lokasi:** `.L/backup-recovery.html`  
**Dokumentasi:** `.L/backup-recovery.md`

## Ringkasan
Panel Backup & Recovery responsif berbasis HTML, CSS, dan JavaScript tanpa dependensi eksternal. Seluruh fungsi demo berjalan di browser dan konfigurasi disimpan menggunakan `localStorage` dengan key `pb-backup-recovery-v1`.

## Menu
1. **Scheduled Backups** — jadwal, tipe Full/Incremental/Differential, lokasi penyimpanan, retensi, kompresi, enkripsi, riwayat.
2. **On-Demand** — membuat backup manual dan memberi nama/catatan.
3. **Restore Points** — memilih backup sukses untuk simulasi pemulihan.
4. **Offsite Storage** — konfigurasi provider, bucket/container, region, replikasi, uji konfigurasi.
5. **Versioning** — jumlah versi, strategi, status versioning.
6. **Retention Policy** — retensi harian, mingguan, bulanan, dan opsi auto-prune.
7. **Encryption** — algoritma AES-256, AES-128, ChaCha20-Poly1305, enkripsi at-rest dan in-transit.
8. **Compression** — Zstandard, GZIP, Deflate, LZ4, dan level kompresi.
9. **Verification** — pilihan metode verifikasi dan pemeriksaan simulasi.
10. **Disaster Recovery** — target RTO/RPO, kontak, checklist.
11. **Migration** — sumber, tujuan, cakupan, dan validasi rencana migrasi.
12. **Archive** — mengarsipkan riwayat dan mengekspor arsip JSON.

## Integrasi relatif
- File berada di folder `.L/` dan dapat dibuka dengan path relatif `./.L/backup-recovery.html` dari root situs.
- Navigasi antar menu dilakukan dalam halaman yang sama menggunakan hash URL.
- Gunakan tautan relatif `./` untuk menghubungkan halaman ini dengan halaman lain di folder `.L/` atau root situs.

## Cara menggunakan
1. Buka `./.L/backup-recovery.html` melalui browser atau GitHub Pages.
2. Pilih menu dari navigasi horizontal.
3. Atur jadwal, lokasi, retensi, enkripsi, dan kompresi.
4. Tekan **Simpan pengaturan** untuk menyimpan konfigurasi lokal.
5. Gunakan **Backup sekarang** atau menu **On-Demand** untuk membuat entri backup simulasi.
6. Pilih restore point yang berstatus Success untuk menjalankan simulasi restore.
7. Ekspor konfigurasi/arsip dalam format JSON.

## Batasan keamanan dan produksi
Implementasi ini adalah antarmuka front-end dengan data simulasi. Tombol backup, restore, verifikasi, migrasi, dan uji provider **belum menjalankan operasi server sebenarnya**. Untuk produksi, hubungkan ke API backend yang memiliki autentikasi dan otorisasi, validasi input, audit log, job queue, object storage, serta penanganan error.

- Jangan menaruh access key, password, token, atau encryption key di HTML/JavaScript.
- Terapkan enkripsi dan checksum pada backend.
- Restore harus memerlukan otorisasi tambahan dan pencatatan audit.
- Uji pemulihan dan kebijakan retensi di lingkungan staging sebelum produksi.
- `localStorage` hanya menyimpan preferensi pada browser/perangkat yang sama; bukan penyimpanan backup.

## File
- `backup-recovery.html` — aplikasi satu file (HTML + CSS + JavaScript).
- `backup-recovery.md` — dokumentasi fitur, penggunaan, integrasi, dan batasan.

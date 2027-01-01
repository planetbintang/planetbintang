# Backup Settings

**Path:** `./backupsettings.html`

## Tujuan
Mengelola pengingat backup serta ekspor dan impor konfigurasi browser.

## Fitur
- Pilih frekuensi pengingat.
- Ekspor konfigurasi PlanetBintang dalam JSON.
- Impor JSON dengan validasi parsing.

## Batasan
Backup hanya mencakup pengaturan localStorage yang tersedia pada browser ini, bukan database atau file server. Untuk backup produksi, gunakan backend terautentikasi, penyimpanan terenkripsi, retensi, checksum, dan uji pemulihan berkala.

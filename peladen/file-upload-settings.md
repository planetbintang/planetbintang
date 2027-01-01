# File Upload Settings — PlanetBintang

## Lokasi
- `.L/file-upload-settings.html`
- `.L/file-upload-settings.md`

## Menu
1. **General** — ukuran maksimum, progres, resume, mode upload, uji pilih file.
2. **File Types** — whitelist ekstensi gambar, dokumen, video, dan arsip.
3. **Size Limits** — ukuran maksimum, jumlah file, kuota pengguna.
4. **Storage** — Local, Azure Blob, AWS S3, Google Cloud Storage, bucket, akses publik, autentikasi.
5. **Thumbnails** — thumbnail otomatis, ukuran/format, kompresi, kualitas.
6. **Processing** — mode pemrosesan, resize, dimensi, watermark.
7. **Virus Scan** — provider pemindaian dan karantina.
8. **CDN** — CDN, URL, durasi cache, distribusi aset.
9. **Permissions** — autentikasi, akses publik, role, jumlah file.
10. **Quotas** — kuota pengguna, kapasitas total, indikator penggunaan.
11. **Backup** — backup otomatis, frekuensi, retensi.
12. **Cleanup** — retensi file sementara, pembersihan file yatim, log.

## Integrasi relatif
Dari root repository:
```html
<a href="./.L/file-upload-settings.html">File Upload Settings</a>
```
Dari halaman yang sudah berada di dalam `.L`:
```html
<a href="./file-upload-settings.html">File Upload Settings</a>
```

## Fungsi front-end
- Navigasi 12 tab tanpa reload.
- Form kontrol, slider, toggle, dropdown, dan whitelist ekstensi.
- Pilih file dan drag-and-drop.
- Validasi browser untuk ekstensi dan ukuran file.
- **Test Upload** membuka pemilih file.
- **Clear Temp Files** mengosongkan daftar uji pada sesi halaman.
- **Save Settings** menyimpan konfigurasi pada `localStorage` dengan key `pb-upload-settings`.

## Catatan produksi
Halaman ini adalah front-end. Uji upload hanya memvalidasi dan menampilkan file pada browser; belum mengirim file ke server. Storage cloud, antivirus, CDN, permission, backup terjadwal, cleanup job, dan resumable upload membutuhkan endpoint serta layanan backend. Tegakkan validasi MIME, ekstensi, ukuran, autentikasi, otorisasi, kuota, dan pemindaian ulang di server. Jangan simpan kredensial cloud di JavaScript atau repository.

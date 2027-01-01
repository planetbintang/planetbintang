# Pemeriksaan dan Pengelolaan BATCH PlanetBintang .L

Folder ini berisi pemeriksa BATCH yang sudah ada. Seluruh alat dalam kebijakan saat ini berjalan dalam mode baca-saja: memindai, memvalidasi, dan menampilkan hasil ke terminal.

## Perintah

Jalankan dari akar repositori:

```sh
node batch/pemeriksa.mjs .
node scripts/audit-batch-folders.mjs
node scripts/kelola-batch-planetbintang.mjs
node scripts/generate-reic-batch.mjs --start 0 --count 100
node scripts/verify-reic-batch.mjs --start 0 --expected 100
```

Skrip `generate-reic-batch.mjs` dipertahankan namanya untuk kompatibilitas pemanggil lama, tetapi sekarang hanya memeriksa data REIC yang sudah ada. Skrip tersebut tidak lagi menghasilkan komponen baru.

## Pemeriksaan

- Inventaris direktori yang memiliki komponen nama `batch`.
- Pemetaan setiap unit BATCH ke sistem inti PlanetBintang.
- Keberadaan titik masuk, dokumentasi, konfigurasi, dan pengujian.
- Validasi struktur komponen REIC dan skema JSON.
- Deteksi file kosong, ekstensi yang perlu ditinjau, nama tidak portabel, placeholder, dan sintaks JavaScript/JSON.

## Batas perubahan

- Tidak membuat folder, file laporan, manifest, indeks, atau komponen REIC baru.
- Tidak menimpa, menghapus, memindahkan, atau mengganti nama berkas sumber.
- Tidak mengeksekusi kode aplikasi dari unit BATCH.
- Hasil audit dikirim ke stdout; keluaran tidak disimpan ke repositori.
- Opsi `--repair` lama pada pengelola BATCH ditolak agar tidak menambahkan file baru.

Perbaikan isi dilakukan langsung pada file yang sudah ada setelah temuan diperiksa. Kode dan fitur lama tetap dipertahankan. Angka target 1.500.000 atau 1.800.000 bukan jumlah aktual sebelum inventaris lengkap dijalankan dan diverifikasi.

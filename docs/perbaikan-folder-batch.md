# Perbaikan folder BATCH — PlanetBintang .L

Repositori: `planetbintang/.L`  
Cabang kerja: `io`

## Tujuan
Setiap unit BATCH harus menjadi bagian operasional dari sistem inti, bukan direktori penampung file. Integrasi wajib mengikuti pemilik subsistem, kontrak masukan/keluaran, konfigurasi, penyimpanan, validasi, pengujian, dan pencatatan.

## Pemetaan pemilik
- PB CORE / BACKEND: layanan inti, API, otorisasi, dan orkestrasi backend.
- REIC RUNTIME: eksekusi terisolasi, proses, antrean, dan validasi artefak.
- RILE / RILEMANAJER: berkas, direktori, dan operasi penyimpanan.
- AUTOMATION CONTROL PLANE: penjadwalan, alur kerja, serta pemulihan terkontrol.
- PB PROTOCOL / INTEGRATION: alamat `pb://`, resolver, dan konektor.
- PB DATA / STORAGE: skema, migrasi, indeks, dan persistensi.
- GALERI / ASSET ENGINE: aset dan metadata media.
- LIVE CODE / DEVELOPMENT: pembuatan, pemeriksaan, dan pengujian kode.
- INFRASTRUCTURE SERVICES: domain, hosting, server, dan pusat data.
- LOCALIZATION / DOCUMENTATION: bahasa, negara, waktu, dan dokumentasi.
- AI / INTEGRATION: layanan AI dan integrasi yang memiliki izin.

## Kontrak minimum setiap unit
1. Titik masuk yang dapat dipanggil oleh runtime induk.
2. README berbahasa Indonesia yang menjelaskan tujuan, pemilik, dependensi, cara menjalankan, dan batas izin.
3. Konfigurasi tervalidasi dan skema data yang berversi.
4. Uji unit/integrasi serta pemeriksaan kegagalan.
5. Log terstruktur, kode keluar yang benar, dan status hasil.
6. Tidak menyimpan rahasia di berkas publik atau menjalankan konten tidak tepercaya.

## Tahapan
1. Inventarisasi semua unit BATCH dari Git index.
2. Petakan tiap unit ke satu sistem inti; unit yang tidak jelas ditandai untuk tinjauan.
3. Periksa titik masuk, dokumentasi, konfigurasi, dan pengujian.
4. Perbaiki satu kelompok terbatas pada satu waktu; jangan menimpa kode lama.
5. Jalankan uji unit, integrasi, keamanan, dan regresi.
6. Catat perubahan, hasil uji, dan jalur pemulihan.

## Batas otomatisasi
`scripts/audit-batch-folders.mjs` hanya mengaudit dan menghasilkan laporan. Workflow terkait hanya mengunggah laporan sebagai artefak. Audit tidak otomatis menulis ulang atau mengeksekusi file aplikasi. Ini disengaja agar perubahan massal tidak merusak sistem yang sudah berjalan. Perbaikan kode dilakukan setelah tiap unit dan dependensinya diperiksa.

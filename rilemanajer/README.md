# RILEMANAJER

RILEMANAJER adalah layanan penyimpanan tetap dan pengelolaan berkas bersama untuk PlanetBintang. Nama FileManajer dan File Manager tetap dikenali sebagai nama lama selama masa peralihan.

## Tanggung jawab sistem

- RILEMANAJER mengelola penyimpanan objek, pemisahan ruang penyimpanan, indeks informasi berkas, dan siklus hidup data.
- SNAPS menjadi sumber pengelolaan kapasitas dan sumber daya. SNAPS menyediakan batas kuota logis yang dikonfigurasi serta melaporkan kapasitas volume penyimpanan yang benar-benar terpasang.
- REIC menggunakan layanan penyimpanan ini dan tidak membuat lokasi penyimpanan tandingan.
- Layanan PlanetBintang serta ruang PPPPPP, BBBBBB, dan RRPPBB memakai mesin penyimpanan yang sama dengan batas ruang masing-masing.

## Susunan penyimpanan

Lokasi data bawaan adalah `/srv/planetbintang/rilemanajer/data`, dapat diubah melalui `RILEMANAJER_STORAGE_ROOT`. Lokasi ini wajib berupa volume persisten di luar folder publik situs dan di luar repositori Git.

Ruang penyimpanan: `planetbintang/`, `reic/`, `snaps/`, `pppppp/`, `bbbbbb/`, `rrppbb/`, `galeri/`, `applications/`, `documents/`, `configuration/`, dan `archives/`. Indeks informasi disimpan pada `.index/<namespace>/`.

## Kapasitas

Atur batas kuota per ruang dalam satuan bita melalui `RILEMANAJER_QUOTA_<NAMESPACE>`, misalnya `RILEMANAJER_QUOTA_REIC`. Mesin penyimpanan menolak penulisan yang melampaui kuota dan menyediakan informasi penggunaan serta sisa kapasitas. Tanpa kuota khusus, batasnya mengikuti kapasitas sistem berkas yang terpasang. Kuota logis tidak boleh dilaporkan sebagai kapasitas fisik yang sudah disediakan.

## Antarmuka pemrograman

`core/storage-engine.mjs` menyediakan `putObject`, `putObjectStream`, `getObject`, `createObjectReadStream`, `deleteObject`, `listObjects`, `inspectCapacity`, dan `listNamespaces`. Semua aplikasi harus memakai antarmuka ini, bukan menulis langsung ke folder penyimpanan milik aplikasi lain. Pengunggahan aliran data menggunakan berkas sementara privat, pemeriksaan batas ukuran dan checksum, lalu penyimpanan tanpa menimpa kunci yang sudah ada. Adapter GALERI tersedia pada `integrations/galeri-storage-adapter.mjs`.

## Persyaratan penerapan

1. Sediakan dan pasang volume penyimpanan persisten.
2. Berikan hak baca dan tulis minimum kepada akun layanan.
3. Atur kuota bersama SNAPS setelah kapasitas volume nyata diukur.
4. Cadangkan data dan indeks informasi secara bersamaan serta uji pemulihan.
5. Simpan berkas pengguna di luar Git; repositori hanya menyimpan kode, skema, dan metadata migrasi.

Perubahan repositori ini menyediakan kontrak penyimpanan dan adapter sistem berkas. Perubahan ini tidak otomatis menyediakan disk server, penyimpanan objek jarak jauh, atau kredensial produksi.

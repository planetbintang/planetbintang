# Pembersihan pemisah kata

Alat ini memeriksa seluruh berkas teks yang tercatat di Git pada repositori aktif.

Pola yang diperbaiki adalah pemisah kata yang ditulis tepat sebagai spasi, garis miring terbalik, spasi. Pola tersebut diganti dengan garis bawah. Garis miring terbalik lain tetap dipertahankan agar jalur, karakter pelolos, ekspresi reguler, dan sintaks program tidak rusak.

## Pemeriksaan

Jalankan:

```sh
node perbaikan/pembersih_pemisah_kata.mjs
```

Pemeriksaan hanya menampilkan berkas yang cocok dan tidak mengubah isi.

## Penerapan

Setelah hasil pemeriksaan ditinjau, jalankan:

```sh
node perbaikan/pembersih_pemisah_kata.mjs --terapkan
```

Periksa perubahan dengan `git diff`, jalankan pengujian proyek, lalu buat commit. Alat ini tidak menghapus berkas, folder, fitur, atau kode lama.

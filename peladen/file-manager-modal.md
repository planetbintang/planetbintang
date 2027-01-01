# File Manager Modal

File Manager responsif untuk PlanetBintang `.L` branch `io`.

## Menu
Dokumen, Download, Gambar, Video, Musik, Arsip, Cloud Storage, Recent Files, Favorites, Shared Files, Trash.

## Toolbar
Properties, New Folder, Copy, Paste, Cut, Delete, Rename, Search, Filter, Sort by, View Options, Upload.

## Integrasi dan batasan
- Menjelajah isi publik `planetbintang/.L` pada branch `io` menggunakan GitHub Contents API.
- Upload, folder, rename, copy/cut/paste, dan Trash tersimpan lokal di browser. Item GitHub bersifat baca-saja karena GitHub Pages statis tidak menyediakan kredensial tulis aman.
- Cloud Storage menampilkan provider sebagai titik integrasi; OAuth belum dikonfigurasi.
- Launcher dipasang di halaman utama dengan path relatif `./file-manager-modal.html`.

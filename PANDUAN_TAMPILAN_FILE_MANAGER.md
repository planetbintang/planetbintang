# PANDUAN TAMPILAN FILE MANAGER PB √

## Sasaran rancangan

Antarmuka PB File Manager disusun mengikuti pola penggunaan GNOME Files: panel navigasi di kiri, bilah lokasi dan navigasi di atas, area daftar atau kisi di kanan, pencarian, serta tindakan berkas yang mudah dijangkau. Identitas PB tetap memakai aksen putih dan biru.

## Susunan tampilan

1. Bilah aplikasi: identitas PB INTI, status penyimpanan, dan tombol masuk.
2. Navigasi samping: Berkas saya, Terbaru, Favorit, folder kategori, lokasi repositori, katalog pola, terminal, GitHub, ChatGPT, dan sistem.
3. Bilah lokasi: kembali, maju, folder induk, lokasi aktif, pilihan daftar/kisi, dan urutan.
4. Bilah tindakan: pencarian, folder baru, berkas baru, dan unggah.
5. Jejak lokasi: tombol Beranda dan setiap induk folder.
6. Area konten: baris berkas dengan nama, ukuran/jenis, atau kisi ikon.
7. Panel tindakan: buka/sunting, unduh, ubah nama, pindah, hapus, dan favorit.
8. Editor dan panel cadangan: penyuntingan teks dan pemulihan data.

## Perilaku tambahan

- Klik kanan pada item membuka menu tindakan.
- Klik dua kali menjalankan tindakan Buka/Pilih yang sudah disediakan.
- Ctrl+F atau Cmd+F memusatkan kursor ke pencarian.
- Ctrl+Shift+N membuat folder baru.
- Alt+Panah kiri/kanan/atas menjalankan kembali, maju, dan folder induk.
- Enter membuka item terpilih; Delete menjalankan alur hapus yang sudah dilindungi autentikasi.
- Seret berkas dari perangkat ke area daftar untuk memulai unggah.
- Escape menutup menu konteks.

## Penyimpanan dan keamanan

Data berkas lokal tetap disimpan pada IndexedDB browser. Menu tambahan tidak mengubah basis data, tidak menghapus berkas, dan tidak mengirim isi berkas ke server. Fitur GitHub tetap memerlukan token yang dimasukkan oleh pemilik; token tidak ditanam pada kode publik.

## Berkas tampilan

- `pb_file_manager_tampilan.css`: lapisan tampilan putih-biru dan tata letak responsif.
- `pb_file_manager_kendali.js`: klik kanan, papan ketik, klik ganda, dan seret-lepas.
- `index.html`: memuat lapisan tampilan dan kendali tambahan setelah aset inti.

## Batas kesetaraan

Tampilan web ini meniru pola antarmuka GNOME Files, bukan menyalin implementasi GTK, Nautilus, atau integrasi sistem operasi GNOME. Akses perangkat keras, mount drive, izin sistem, thumbnail native, dan operasi filesystem OS tetap dibatasi oleh browser.

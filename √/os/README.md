# √OS — PlanetBintang Web Desktop

√OS adalah lingkungan desktop berbasis web untuk GitHub Pages. Jalankan melalui `./√/os/`.

## Fungsi yang tersedia
- Desktop, dock, menu aplikasi, jam, status koneksi.
- Pengelola berkas virtual lokal: membuat berkas/folder, unggah berkas teks, ubah nama, hapus, dan penyimpanan melalui localStorage browser.
- Catatan dengan simpan lokal dan ekspor TXT.
- Peramban pembuka URL pada tab terpisah.
- Terminal perintah terbatas (`help`, `date`, `time`, `whoami`, `pwd`, `ls`, `clear`, `echo`, `version`).
- Pengaturan tema, skala, serta penghapusan data aplikasi lokal.
- Jendela aplikasi dapat dipindah, diminimalkan, dimaksimalkan, dan ditutup.

## Batas teknis
Versi GitHub Pages ini adalah Web Desktop OS, bukan kernel OS native. Terminal bersifat simulasi perintah aman; file manager bekerja pada ruang penyimpanan aplikasi di browser dan tidak memperoleh akses bebas ke seluruh disk, proses, driver, atau perangkat keras. Akun, jaringan privat, sinkronisasi cloud, dan layanan backend membutuhkan server/API terautentikasi tersendiri.

## Penyimpanan dan privasi
Data berkas virtual dan catatan disimpan pada localStorage browser di perangkat/peramban saat ini. Menghapus data situs atau menggunakan mode privat dapat menghilangkannya. Jangan menyimpan rahasia atau kata sandi.

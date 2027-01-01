# Panel Server PlanetBintang

Panel web untuk administrasi hosting dengan navigasi terpisah: ringkasan, pemantauan, situs web, domain, DNS, SSL, aplikasi, layanan, sumber daya, terminal, penjadwal, basis data, berkas, FTP/SSH, email, keamanan, cadangan, catatan sistem, pengguna, kuota, dan pengaturan.

## Penerbitan

Folder ini berada pada `webpanel/` di repositori Pages. Buka:

`https://planetbintang.github.io/webpanel/`

## Mesin PlanetBintang .L

Antarmuka memuat adapter `window.PlanetBintang` atau `window.PLANETBINTANG` bila runtime inti tersedia. Peristiwa kesiapan diterbitkan sebagai `planetbintang:webpanel:siap`. Objek publik `window.PlanetBintangWebPanel` menyediakan navigasi, pemuatan tampilan, dan pemanggilan gerbang API.

## Batas keamanan dan arsitektur

GitHub Pages hanya menyajikan berkas statis. HTML dan JavaScript yang diterbitkan tidak memiliki hak untuk mengelola layanan sistem operasi, DNS registrar, firewall, daemon, basis data jarak jauh, atau akun server. Untuk fungsi nyata, jalankan agen backend PlanetBintang .L pada VPS atau server yang dikelola dan hubungkan alamat gerbang API HTTPS melalui halaman Pengaturan.

Backend wajib menerapkan autentikasi, otorisasi per peran, perlindungan CSRF, validasi masukan, pembatasan laju, audit, manajemen rahasia di sisi server, dan daftar perintah yang diizinkan. Jangan menyediakan shell bebas kepada peramban. Endpoint terminal pada antarmuka hanya mengirim permintaan ke `POST /terminal/permintaan`; backend harus menolak perintah yang tidak diizinkan. Endpoint kesehatan yang diharapkan adalah `GET /status`.

Data tabel saat ini disimpan sebagai preferensi lokal peramban dan bukan basis data produksi. Tidak ada nilai metrik server palsu yang ditampilkan. Fitur yang membutuhkan hak istimewa akan menunggu backend.

## Berkas

- `index.html`: kerangka antarmuka dan kelompok navigasi.
- `gaya.css`: sistem visual responsif putih-biru.
- `konfigurasi.js`: pengaturan runtime nonrahasia.
- `mesin.js`: navigasi, tabel, CRUD lokal, adapter runtime, dan gerbang API.
- `panduan.md`: dokumentasi instalasi dan batas keamanan.

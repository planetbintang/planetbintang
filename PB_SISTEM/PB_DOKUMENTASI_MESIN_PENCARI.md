# |√| DOKUMENTASI MESIN PENCARI TERPADU PB

## Tujuan
Mesin pencari terpadu menyediakan satu bidang pencarian pada halaman folder dan subfolder PB.
Integrasi memakai pemanggil pusat sehingga halaman yang memuat pengendali pusat memperoleh fitur yang sama.
Tampilan mengikuti warna putih dan biru serta menggunakan label Bahasa Indonesia.

## Cakupan
- Pencarian lokal pada tautan pohon folder dan isi halaman yang sedang dibuka.
- Pencarian jalur folder, subfolder, dan berkas pada repositori yang tercatat di peta pb_.
- Hasil pencarian direktori memiliki tautan langsung ke jalur asal GitHub.
- Tautan menuju pusat FileManajer pb_.
- Tautan menuju repositori Pencarian Utama.
- Panel pengendali direktori pb_ tetap tersedia sebagai sarana pemindaian dan pemeriksaan.

## Berkas utama
- `PB_MESIN_PENCARI_TERPADU.js`: antarmuka, pencarian lokal, pemuatan pengelola direktori, dan hasil.
- `PB_MESIN_PENCARI_TERPADU.css`: tata letak responsif putih dan biru.
- `PB_SISTEM/PB_PUSAT_SISTEM.js`: pemanggil bersama untuk semua halaman folder PB.
- `PB_PENGELOLA_DIREKTORI.js` pada repositori `planetbintang/pb_`: pemindaian pohon, pencarian jalur, dan tautan hasil.

## Cara kerja
1. Halaman folder memuat pengendali pusat.
2. Pengendali pusat memuat modul mesin pencari terpadu.
3. Pencarian tampilan ini memeriksa tautan dan judul yang tersedia pada halaman aktif.
4. Pencarian seluruh direktori memuat pengelola direktori pb_ saat tombol digunakan.
5. Pengelola membaca peta repositori dan memindai pohon GitHub secara baca saja.
6. Kata pencarian dicocokkan terhadap jalur folder dan berkas.
7. Hasil menampilkan nama repositori, cabang, jalur, jenis entri, dan tautan asal.

## Batas operasional
- Pemindaian direktori berjalan ketika diminta, bukan sebagai proses latar belakang.
- Cakupan pemindaian mengikuti daftar repositori pada `PB_PETA_INTEGRASI.json`.
- Hasil hanya mencakup pohon yang berhasil dibaca pada sesi pemindaian.
- GitHub API dapat membatasi permintaan atau mengembalikan pohon terpotong.
- Halaman GitHub Pages tidak memperoleh hak tulis ke repositori hanya dengan menampilkan FileManajer.
- Perubahan berkas tetap memerlukan autentikasi sisi server yang aman.
- Token atau kredensial tidak boleh ditanam pada JavaScript publik.
- Tidak ada GitHub Actions, Workflow, atau Copilot yang ditambahkan.

## Pengujian
- Periksa sintaks JavaScript pada mesin pencari terpadu.
- Periksa sintaks JavaScript pada pengelola direktori pb_.
- Periksa pemanggil pusat dan alamat modul CSS.
- Uji pencarian lokal dengan nama menu atau folder yang tampak.
- Uji pencarian direktori setelah pemindaian berhasil.
- Uji tautan hasil menuju berkas atau folder asal.
- Uji tampilan pada lebar layar seluler dan desktop.

## Pemeliharaan
Pertahankan seluruh berkas yang sudah ada.
Perubahan berikutnya dilakukan pada modul bersama agar seluruh halaman tetap seragam.
Perbarui dokumentasi ini apabila skema peta direktori atau antarmuka pengelola berubah.

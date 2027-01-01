# Kontrol Panel GitHub PLANETBINTANG

Kontrol Panel GitHub adalah antarmuka pengelolaan repositori yang menggunakan GitHub REST API secara langsung.

## Sasaran awal

- Pemilik: planetbintang
- Repositori: planetbintang.com
- Cabang: io
- Jalur panel: Kontrol_Panel_GitHub/

## Penggunaan

1. Buka halaman `Kontrol_Panel_GitHub/index.html` melalui penyajian situs atau lingkungan lokal.
2. Buat token akses pribadi GitHub berbutir halus.
3. Batasi akses token hanya pada repositori `planetbintang/planetbintang.com`.
4. Berikan izin `Contents: Read and write`.
5. Masukkan token, pemilik, nama repositori, dan cabang.
6. Hubungkan untuk membaca daftar folder dan berkas.
7. Pilih berkas untuk membaca dan menyunting isinya.
8. Simpan perubahan untuk membuat commit pada cabang yang dipilih.

## Perlindungan

Token tidak disimpan di penyimpanan lokal, kuki, atau basis data. Token berada di memori halaman selama sesi aktif. Putuskan sambungan atau tutup halaman untuk menghapus token dari sesi.

Jangan menaruh token dalam kode sumber, berkas konfigurasi publik, URL, atau pesan commit. Gunakan token dengan izin minimum. Akses tulis hanya diberikan kepada pengguna yang memang berwenang.

## Batas fungsi

Panel saat ini menyediakan pembacaan daftar folder, pembacaan berkas teks, pembuatan berkas, dan pembaruan berkas. Operasi simpan menghasilkan commit GitHub. Panel tidak menghapus berkas, tidak mengubah pengaturan repositori, tidak mengelola rahasia, dan tidak membuat GitHub Actions.

Panel hanya bekerja pada repositori dan cabang yang ditentukan dalam antarmuka. Pembangunan ini tidak mengubah repositori lain.

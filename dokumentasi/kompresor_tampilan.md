# Kompresor Tampilan Twig PB

## Tujuan
Menghasilkan berkas HTML statis dari tampilan Twig yang sudah ada. Berkas Twig asli tidak dihapus dan tetap menjadi sumber aplikasi PHP dinamis.

## Berkas
- `aplikasi/Kompresor/KompresorTwig.php`: mesin render Twig dan pemadat HTML.
- `aplikasi/Konsol/kompresi_tampilan.php`: perintah pembentukan HTML.
- `public/dashboard.html`: hasil HTML statis yang dapat disajikan oleh peladen web.

## Menjalankan
Dari akar repositori, jalankan:

```sh
php aplikasi/Konsol/kompresi_tampilan.php
```

Pastikan dependensi Composer telah dipasang. Perintah merender `tampilan/dasbor.twig` menggunakan kerangka Twig yang sudah ada, memadatkan hasil HTML, lalu menulis hasil secara atomik ke `public/dashboard.html`.

## Batas keamanan dan fungsi
HTML statis adalah pratinjau antarmuka. Ia tidak menjalankan PHP, sesi masuk, token CSRF, atau kueri basis data. Nilai privat tidak dimasukkan ke hasil statis. Untuk data akun dan tindakan pengelolaan, gunakan aplikasi dinamis melalui `public/index.php`. Kompresor tidak mengubah atau menghapus berkas Twig sumber.

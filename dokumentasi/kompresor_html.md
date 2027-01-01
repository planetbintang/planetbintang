# Kompresor HTML PB Panel Kontrol

## Lokasi dan fungsi
- `aplikasi/Kompresor/KompresorHtml.php`: mesin kompresi HTML sisi peladen berbasis PHP.
- `aplikasi/Konsol/kompresi_html.php`: perintah untuk memadatkan berkas dari terminal.
- `public/kompresor.html`: alat kompresi mandiri di peramban; pemrosesan berlangsung lokal.
- `public/dashboard.html`: pusat akses HTML statis PB Panel Kontrol.

## Jenis kompresi
- **Ringan**: menghapus komentar biasa dan spasi antartag.
- **Standar**: merapikan spasi teks di luar elemen yang peka terhadap spasi.
- **Padat**: profil standar dengan penghapusan komentar nonkondisional. Komentar kondisi dan lisensi dipertahankan.

## Pemakaian terminal
```sh
php aplikasi/Konsol/kompresi_html.php sumber.html hasil.html standar
```
Pilihan jenis: `ringan`, `standar`, atau `padat`.

## Batas keselamatan
Kompresor tidak menghapus tanda kutip atribut, tidak mengubah atribut, dan tidak mengompresi isi JavaScript/CSS. Isi `pre`, `textarea`, `script`, `style`, `code`, dan `svg` dipertahankan. Tetap uji hasil sebelum penerapan produksi. Kompresi tidak menggantikan sanitasi HTML atau pemeriksaan keamanan aplikasi.

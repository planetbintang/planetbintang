# Sistem Identitas dan Resolusi PlanetBintang

## Tujuan
Sistem ini menyatukan identitas pemilik GitHub, repositori situs, alamat GitHub Pages, domain PlanetBintang, serta protokol internal `pb://`.

## Pemetaan identitas
- `.`, `:`, `planetbintang/`, dan `planetbintang/planetbintang.github.io` menunjuk akar situs GitHub Pages.
- `pb://planetbintang` dan `pb://planetbintang.github.io` menunjuk akar situs.
- `pb://planetbintang.com` dan `pb://com.planetbintang` menunjuk akar domain.
- `https://github.com/planetbintang` menunjuk halaman pemilik.
- `https://github.com/planetbintang/planetbintang.github.io` menunjuk repositori.
- `https://planetbintang.com/.com` dan `https://planetbintang.com/planetbintang.github.io` dikenali sebagai alias akar domain.

## Antarmuka pemrograman
Setelah halaman utama dimuat, gunakan:
- `PB.resolusi.alamat.uraikan(alamat)`
- `PB.resolusi.biner.keBiner(nilai)`
- `PB.resolusi.biner.dariBiner(teks)`
- `PB.resolusi.biner.tambah(kiri, kanan)`
- `PB.resolusi.aritmetika(operasi, a, b)`
- `PB.resolusi.periksa()`
- `PBResolusiHasilUji` untuk hasil uji otomatis.

## Keamanan
Resolusi hanya menerima ruang nama PlanetBintang dan host GitHub yang telah ditetapkan. Jalur `..`, pemisah tersandi, dan karakter nol ditolak. Mesin ini tidak melakukan pengalihan halaman secara otomatis dan tidak menyimpan token atau rahasia.

## Batas penerapan
Sistem ini berjalan di sisi peramban pada GitHub Pages. DNS, sertifikat TLS, kepemilikan domain, autentikasi repositori privat, dan layanan backend tidak dapat dibuat hanya dengan pemetaan alias; semuanya memerlukan konfigurasi layanan terkait.

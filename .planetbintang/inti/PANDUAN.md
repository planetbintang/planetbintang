# Mesin inti identitas PlanetBintang

Direktori ini menyediakan pengurai alamat, mesin biner, dan mesin resolusi yang dapat dijalankan.

## Komponen

- pengurai_alamat.mjs: mengurai skema pb://, identitas, hierarki, dan rute titik dua.
- mesin_biner.mjs: konversi UTF-8 dan biner, operasi aritmetika, operasi bit, serta SHA-256.
- mesin_resolusi.mjs: pemetaan alias ke tujuan HTTPS, pengelolaan alias, dan riwayat resolusi.
- konfigurasi_mesin.reic: konfigurasi standar sistem dalam format teks berkunci.

## Pemakaian

Impor fungsi dari berkas MJS melalui peramban yang mendukung modul JavaScript atau Node.js modern.

Contoh:

    import { uraikanAlamat } from "./pengurai_alamat.mjs";
    import { mesinResolusi } from "./mesin_resolusi.mjs";
    import { teksKeBiner, binerKeTeks, jumlahBiner } from "./mesin_biner.mjs";

    console.log(uraikanAlamat("pb://planetbintang.github.io:galeri"));
    console.log(mesinResolusi.selesaikan("pb://planetbintang.github.io:galeri"));
    console.log(teksKeBiner("PLANETBINTANG"));
    console.log(binerKeTeks("01010000 01000010"));
    console.log(jumlahBiner("1010", "0011"));

## Kontrak alamat

- Titik memisahkan unsur nama dan ruang identitas.
- Garis miring memisahkan tingkat hierarki.
- Titik dua memisahkan identitas dari rute.
- pb:// menandai alamat dalam skema PlanetBintang.
- Segmen relatif titik dan titik dua titik ditolak.
- Tujuan publik wajib menggunakan HTTPS.

## Batas operasional

Pemetaan alias merupakan resolusi pada tingkat aplikasi. Ini bukan pengganti pendaftaran domain, DNS, sertifikat TLS, atau konfigurasi hosting. Alias domain hanya berfungsi secara publik apabila domain dan layanan tujuannya tersedia.

Berkas lama tidak dihapus, dipindahkan, atau diganti oleh penambahan mesin inti ini.

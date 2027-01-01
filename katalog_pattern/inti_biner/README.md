# PB INTI BINER √

Pusat katalog komponen simbol, teks, angka, pola, dan antarmuka planetbintang.

## Ringkasan

- 1.500 identitas komponen: PB_0001 sampai PB_1500.
- 30 kelompok, masing-masing memuat 50 simbol.
- 30 berkas SVG sprite; setiap sprite berisi 50 simbol yang dapat dipanggil memakai ID SVG.
- UTF-8, SVG mandiri, metadata judul dan deskripsi, serta pola biner deterministik 32 bit.
- Tidak mengganti atau menghapus berkas lama.

## Indeks pusat

- [PB_INDEKS_PUSAT_1500.json](./PB_INDEKS_PUSAT_1500.json)
- [Pembangun 1.500 komponen](../PB_PEMBANGUN_1500_INTI.py)

## Daftar kelompok

| No | Kelompok | Rentang identitas | Berkas |
|---:|---|---|---|
| 01 | pusat | PB_0001–PB_0050 | [Buka sprite](./pusat/PB_INTI_PUSAT_001_050.svg) |
| 02 | simbol | PB_0051–PB_0100 | [Buka sprite](./simbol/PB_INTI_SIMBOL_001_050.svg) |
| 03 | teks | PB_0101–PB_0150 | [Buka sprite](./teks/PB_INTI_TEKS_001_050.svg) |
| 04 | angka | PB_0151–PB_0200 | [Buka sprite](./angka/PB_INTI_ANGKA_001_050.svg) |
| 05 | geometri | PB_0201–PB_0250 | [Buka sprite](./geometri/PB_INTI_GEOMETRI_001_050.svg) |
| 06 | garis | PB_0251–PB_0300 | [Buka sprite](./garis/PB_INTI_GARIS_001_050.svg) |
| 07 | arah | PB_0301–PB_0350 | [Buka sprite](./arah/PB_INTI_ARAH_001_050.svg) |
| 08 | navigasi | PB_0351–PB_0400 | [Buka sprite](./navigasi/PB_INTI_NAVIGASI_001_050.svg) |
| 09 | kendali | PB_0401–PB_0450 | [Buka sprite](./kendali/PB_INTI_KENDALI_001_050.svg) |
| 10 | masukan | PB_0451–PB_0500 | [Buka sprite](./masukan/PB_INTI_MASUKAN_001_050.svg) |
| 11 | keluaran | PB_0501–PB_0550 | [Buka sprite](./keluaran/PB_INTI_KELUARAN_001_050.svg) |
| 12 | data | PB_0551–PB_0600 | [Buka sprite](./data/PB_INTI_DATA_001_050.svg) |
| 13 | keamanan | PB_0601–PB_0650 | [Buka sprite](./keamanan/PB_INTI_KEAMANAN_001_050.svg) |
| 14 | jaringan | PB_0651–PB_0700 | [Buka sprite](./jaringan/PB_INTI_JARINGAN_001_050.svg) |
| 15 | berkas | PB_0701–PB_0750 | [Buka sprite](./berkas/PB_INTI_BERKAS_001_050.svg) |
| 16 | folder | PB_0751–PB_0800 | [Buka sprite](./folder/PB_INTI_FOLDER_001_050.svg) |
| 17 | aplikasi | PB_0801–PB_0850 | [Buka sprite](./aplikasi/PB_INTI_APLIKASI_001_050.svg) |
| 18 | modul | PB_0851–PB_0900 | [Buka sprite](./modul/PB_INTI_MODUL_001_050.svg) |
| 19 | status | PB_0901–PB_0950 | [Buka sprite](./status/PB_INTI_STATUS_001_050.svg) |
| 20 | waktu | PB_0951–PB_1000 | [Buka sprite](./waktu/PB_INTI_WAKTU_001_050.svg) |
| 21 | media | PB_1001–PB_1050 | [Buka sprite](./media/PB_INTI_MEDIA_001_050.svg) |
| 22 | warna | PB_1051–PB_1100 | [Buka sprite](./warna/PB_INTI_WARNA_001_050.svg) |
| 23 | ukuran | PB_1101–PB_1150 | [Buka sprite](./ukuran/PB_INTI_UKURAN_001_050.svg) |
| 24 | pola | PB_1151–PB_1200 | [Buka sprite](./pola/PB_INTI_POLA_001_050.svg) |
| 25 | matematika | PB_1201–PB_1250 | [Buka sprite](./matematika/PB_INTI_MATEMATIKA_001_050.svg) |
| 26 | logika | PB_1251–PB_1300 | [Buka sprite](./logika/PB_INTI_LOGIKA_001_050.svg) |
| 27 | biner | PB_1301–PB_1350 | [Buka sprite](./biner/PB_INTI_BINER_001_050.svg) |
| 28 | antarmuka | PB_1351–PB_1400 | [Buka sprite](./antarmuka/PB_INTI_ANTARMUKA_001_050.svg) |
| 29 | perangkat | PB_1401–PB_1450 | [Buka sprite](./perangkat/PB_INTI_PERANGKAT_001_050.svg) |
| 30 | integrasi | PB_1451–PB_1500 | [Buka sprite](./integrasi/PB_INTI_INTEGRASI_001_050.svg) |

## Pemanggilan simbol

Setiap simbol memiliki ID pb_0001 sampai pb_1500 di dalam sprite kelompoknya. Contoh pemanggilan:

    <svg xmlns="http://www.w3.org/2000/svg">
      <use href="./pusat/PB_INTI_PUSAT_001_050.svg#pb_0001"/>
    </svg>

## Standar penamaan

- Folder menggunakan huruf kecil dan pemisah garis bawah.
- Berkas menggunakan awalan PB_INTI_ dan nama kelompok.
- Identitas simbol memakai awalan PB_ dengan empat digit.
- Nama kelompok dan deskripsi menggunakan Bahasa Indonesia.

## Status

Katalog ini menyediakan 1.500 simbol dalam 30 berkas kelompok, bukan 1.500 berkas terpisah. Indeks pusat menjadi acuan pemetaan identitas dan lokasi setiap simbol.

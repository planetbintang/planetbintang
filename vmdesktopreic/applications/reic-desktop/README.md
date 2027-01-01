# REIC Desktop — Aplikasi 001

Fondasi desktop web PlanetBintang pada direktori `vmdesktopreic/applications/reic-desktop/`.

## Bahasa dan antarmuka
Antarmuka aplikasi menggunakan Bahasa Indonesia sebagai bahasa utama. Kamus bersama berada pada `bahasa/indonesia.reicjs`; standar penerjemahan seluruh produk dijelaskan pada `../../BAHASA-INDONESIA.reic`.

## Menjalankan
Sajikan direktori ini melalui server HTTP statis dan buka `index.html`. Shell membutuhkan REIC Runtime induk yang menyediakan `window.REIC`. Jika runtime belum tersedia, aplikasi menampilkan pesan kesalahan dalam Bahasa Indonesia.

## Komponen
- Bootstrap dan pengendali desktop
- Registri aplikasi
- Pengelola jendela, pencarian, jam, dan preferensi lokal
- Pemeriksaan dasar aplikasi

## Format
HTML, CSS, ECMAScript Modules, `.REIC`, `.REICSS`, dan `.REICJS`. Sintaks, API, protokol, serta ekstensi standar dipertahankan agar interoperabel. Tidak menggunakan format executable khusus Windows atau macOS.

Target 500+ berkas per aplikasi berarti berkas bermakna yang saling terhubung dan diuji, bukan salinan atau berkas kosong. Pembangunan seluruh 551 aplikasi dilakukan sebagai rangkaian perubahan langsung pada cabang `io`, tanpa menambahkan workflow GitHub Actions.

# Pembangunan Aplikasi PlanetBintang

Direktori ini menampung aplikasi web PlanetBintang yang memakai runtime web terbuka dan kontrak berkas REIC.

## Standar penamaan

Nama direktori aplikasi, subdirektori, dan berkas menggunakan Bahasa Indonesia dengan huruf kecil. Gunakan garis bawah untuk memisahkan kata. Jangan gunakan awalan angka, tanda hubung, spasi, atau nama berkas berhuruf kapital.

Setiap aplikasi berada langsung di bawah direktori aplikasi, misalnya `aplikasi/pengelola_berkas/`. Nama ranah `cache` distandarkan menjadi `tembolok`. Berkas panduan menggunakan `panduan.md`, skema menggunakan `skema.reicg`, dan manifes menggunakan `manifes_paket.reicg`. Berkas `index.html` dipertahankan sebagai titik masuk web.

## Pabrik paket 512 berkas

Jalankan dari akar repositori:

    node scripts/pabrik-aplikasi.mjs nama_aplikasi

Nama aplikasi menggunakan huruf kecil dan garis bawah, misalnya `pengelola_berkas`. Pabrik menghasilkan 32 ranah x 16 artefak = 512 berkas unik serta satu manifes paket. Berkas yang sudah ada tidak ditimpa secara bawaan. Gunakan `--paksa` hanya jika memang ingin mengganti hasil yang sudah ada.

## Ekstensi

Paket menggunakan ekstensi web umum (`.html`, `.css`, `.js`, `.mjs`, `.md`) bersama format PlanetBintang (`.reic`, `.reicss`, `.reicjs`, `.reicdb`, `.reicg`, `.ae`, `.ea`, `.aeea`, `.ieje`, `.nz`). Berkas manifes dan skema berekstensi REICG dapat berisi teks JSON terstruktur tanpa memakai ekstensi `.json`.

## Integrasi dan batasan

Pabrik menyiapkan sumber aplikasi, bukan mengklaim layanan backend aktif. Integrasi kernel, basis data jarak jauh, identitas, penyimpanan bersama, dan proses server membutuhkan adaptor backend dengan autentikasi dan pengujian. Jangan menaruh token atau rahasia di berkas publik GitHub Pages.

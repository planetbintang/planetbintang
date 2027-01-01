# Standar PlanetBintang

- `mesin.js`: IndexedDB, cadangan localStorage, klien REST, dan GraphQL.
- `tampilan.css`: token putih-biru, komponen responsif, dan fokus aksesibel.
- `skema.graphql`: kontrak Query dan Mutation.
- `bahasa-indonesia.yml`: kebijakan bahasa dan perlindungan berkas.

## Operasi
Create: `penyimpananPlanetBintang.buat(data)` atau `apiPlanetBintang.buat(url,data)`.
Read: `daftar()`, `ambil(id)`, `daftar(url)`, `ambil(url,id)`.
Update: `ubah(id,data)`, `ubah(url,id,data)`, `perbarui(url,id,data)`.
Delete: `hapus(id)` atau `hapus(url,id)`.
GraphQL: `apiPlanetBintang.graphql(url,query,variables)`.

Konfigurasikan endpoint HTTPS untuk layanan jarak jauh. GitHub Pages adalah hosting statis; penyimpanan lintas pengguna dan GraphQL sisi server membutuhkan backend aktif. Ekstensi AEEA, AE, EA, IEJE, dan NZ tetap dipertahankan dengan isi JSON UTF-8 terstandar.

## Penghubung keseluruhan aplikasi

- `inti/penghubung_keseluruhan.js`: penghubung pusat yang memeriksa protokol, mesin akar, mesin integrasi, registri, layanan terpadu, pengujian, dan peta aplikasi.
- Aplikasi yang didaftarkan berdasarkan direktori yang telah diverifikasi: Galeri, VM Desktop REIC, OS Media, RILE, Aireber, Aicair, VendorDomain, dan WebAplikasi.
- API: `PB.keseluruhan.mulai()`, `PB.keseluruhan.periksa()`, `PB.keseluruhan.daftarAplikasi()`.
- Peristiwa: `pb:keseluruhan:siap` membawa hasil pemeriksaan terstruktur.
- Skrip dimuat paling akhir pada `index.html` utama dan delapan halaman aplikasi yang telah diverifikasi: `galeri/`, `vmdesktopreic/`, `osmedia/`, `rile/`, `aireber/`, `aicair/`, `vendordomain/`, dan `webaplikasi/`.

## Integrasi layanan terpadu

- `layanan/mesin_layanan_terpadu.js`: registri operasional 124 layanan, validasi kontrak, kendali peran, adaptor, peristiwa, audit, transaksi lokal, aritmetika, operasi biner, dan sidik digital.
- `layanan/uji_layanan_terpadu.js`: pengujian otomatis mesin layanan, registrasi, izin, transaksi, dan operasi inti.
- `index.html`: memuat mesin layanan setelah protokol, mesin akar, mesin integrasi, dan registri; pengujian dimuat sesudah mesin layanan.
- Integrasi registri mempertahankan mesin akar, protokol PB, dan registri sistem yang sudah ada.

Layanan bawaan berstatus TERSEDIA sampai adaptor dan infrastruktur nyata disediakan. Status TERSEDIA tidak berarti layanan eksternal aktif. GitHub Pages hanya menjalankan sisi peramban dan tidak menyediakan server rahasia atau basis data bersama.

# Panduan integrasi Protokol PB

## Tujuan
Dokumen ini menetapkan urutan pemuatan konfigurasi PB pada halaman web PlanetBintang. Komponen hanya mengatur navigasi alamat publik dan tidak memberikan hak akses ke layanan privat.

## Urutan pemuatan
1. Muat `konfigurasi.js`.
2. Muat `daftar_layanan.js`.
3. Muat `aturan_alamat.js`.
4. Muat `kebijakan_keamanan.js`.
5. Muat `pemetaan_rute.js`.
6. Muat `pemeriksaan.js`.
7. Muat `pengarah.js` setelah seluruh konfigurasi siap.

## Contoh pemasangan
Tambahkan elemen skrip berikut pada halaman yang membutuhkan fungsi PB, dengan jalur relatif yang sesuai:

```html
<script src="./konfigurasi.js" defer></script>
<script src="./daftar_layanan.js" defer></script>
<script src="./aturan_alamat.js" defer></script>
<script src="./kebijakan_keamanan.js" defer></script>
<script src="./pemetaan_rute.js" defer></script>
<script src="./pemeriksaan.js" defer></script>
```

Gunakan `PB_ATURAN_ALAMAT.uraikan(alamat)` untuk memvalidasi alamat sebelum navigasi. Jangan mengandalkan nama layanan sebagai bukti bahwa halaman tujuan benar-benar tersedia.

## Integrasi backend
Jika kelak tersedia layanan backend, backend harus memvalidasi ulang domain, jalur, identitas pengguna, izin, dan tanda tangan permintaan. Jangan menaruh kunci rahasia, token akses, atau kredensial di berkas JavaScript publik.

## Batasan GitHub Pages
GitHub Pages menyajikan berkas statis. Berkas konfigurasi ini tidak menyediakan basis data, autentikasi server, antrean pesan, maupun API privat. Fitur tersebut memerlukan layanan backend terpisah.

## Pemeliharaan
Perubahan domain harus dilakukan serentak pada konfigurasi pusat, aturan alamat, dokumentasi, dan pengujian. Pertahankan kompatibilitas jalur lama sampai ada keputusan migrasi yang disetujui.

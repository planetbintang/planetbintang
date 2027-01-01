# Pengendali Pembangunan PlanetBintang

Direktori ini memuat alat pemeriksaan target skala besar. Pengendali tidak mengarang jumlah berkas dan tidak menganggap berkas yang baru direncanakan sebagai berkas yang sudah ada.

## Target
- 5.000 berkas kode.
- Sekurang-kurangnya 1.500 baris pada setiap berkas.
- Sekurang-kurangnya 7.500.000 baris secara keseluruhan.
- Tidak ada berkas kosong.
- Kode lama dipertahankan.

## Pemeriksaan
Jalankan dari akar repositori:

```sh
node .planetbintang/pembangunan/pengendali_pembangunan.js . laporan_pembangunan.json
```

Kode keluar nol hanya jika seluruh target pemeriksaan terpenuhi. Kode keluar dua menunjukkan target belum terpenuhi. Laporan mencatat jumlah aktual, kekurangan, jumlah baris setiap berkas, dan sidik SHA-256.

## Batasan
Pengendali ini merupakan alat audit, bukan generator kode palsu. Ia tidak menggandakan baris, tidak membuat berkas kosong, tidak mengubah kode lama, dan tidak menyatakan 5.000 berkas sudah tersedia tanpa pemeriksaan pada pohon kerja.

# Arsitektur Sistem ./ dan /

Rancangan sistem PlanetBintang berbahasa Indonesia. Ruang kerja relatif `./` dan akar sistem `/` dipisahkan agar identitas, konfigurasi, pengelolaan berkas, dan relasi komponennya tidak tercampur.

## Pembagian tepat 14.000 berkas

| Komponen | Jumlah |
|---|---:|
| Aplikasi | 1.500 |
| Kernel | 2.000 |
| Sistem akar ./ dan / | 1.000 |
| CPU | 1.500 |
| Memori | 1.500 |
| Penyimpanan | 1.500 |
| Prosesor | 1.500 |
| Perangkat keras | 2.000 |
| Pengelola proses | 1.000 |
| Konfigurasi dan integrasi | 1.000 |
| Pengujian dan dokumentasi | 500 |
| **Total** | **14.000** |

## Membuat seluruh berkas

Jalankan `node arsitektur_sistem/generasi_berkas.mjs` dari akar repositori. Program membuat dua pohon sistem, berkas bernomor unik, isi awal yang dapat dibaca, katalog, dan ringkasan hitungan. Berkas yang sudah ada tidak ditimpa; berkas bentrok dilewati.

## Alur hubungan

APLIKASI → KERNEL → SISTEM ./ DAN / → CPU → MEMORI → PENYIMPANAN → PROSESOR → PERANGKAT KERAS → PROSES.

Tidak ada GitHub Actions atau workflow yang ditambahkan.

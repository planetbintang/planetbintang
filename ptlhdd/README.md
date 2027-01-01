# ARSITEKTUR HARDWARE — BAHASA MESIN KOMPONEN PTL HDD

Bahasa antarmuka, nama folder, nama berkas, keterangan, dan konfigurasi: Bahasa Indonesia.

## Identitas partisi
- PARTISI 1: `./` — ruang data dan berkas pengguna PTL HDD.
- PARTISI 2: `/` — akar sistem, pengendali, konfigurasi, layanan, dan proses.
- Kedua identitas adalah titik pemasangan logis. Penetapan perangkat fisik dan pemformatan tidak dilakukan otomatis.

## Urutan BOOT
1. USB
2. CD
3. NETWORK IP

Urutan dapat diubah melalui konfigurasi. NETWORK IP memerlukan perangkat jaringan, alamat/layanan jaringan, dan sumber boot yang sah.

## Lapisan sistem
1. pengenal_perangkat
2. pengendali_perangkat
3. bahasa_mesin
4. pengelola_penyimpanan
5. pengelola_partisi
6. pemuat_boot
7. pengelola_proses
8. pemantauan_dan_pemulihan
9. keamanan_dan_izin
10. antarmuka_dan_dokumentasi
11. pengujian_dan_validasi
12. layanan_perangkat
13. konfigurasi_dan_identitas
14. integrasi_dan_penerapan

## Ekstensi PlanetBintang
- `.aeea` — antarmuka dan deskripsi komponen.
- `.ae` — definisi inti dan identitas.
- `.ea` — data dan tabel pemetaan.
- `.ieje` — lapisan proses dan penghubung.
- `.nz` — konfigurasi dan ketentuan.

## Jumlah berkas
Generator menghasilkan tepat 14.000 berkas satuan: 14 folder × 1.000 berkas. Setiap nama berkas memakai kosakata Bahasa Indonesia dan nomor urut untuk menjaga keunikan.

## Keselamatan
Berkas ini mendefinisikan arsitektur dan simulasi pengelolaan perangkat. Pemformatan, penghapusan, penulisan sektor, perubahan tabel partisi, dan pengaturan boot fisik harus memerlukan deteksi perangkat, pemeriksaan identitas, hak akses, konfirmasi eksplisit, serta cadangan. Generator tidak menjalankan operasi perangkat keras yang merusak.

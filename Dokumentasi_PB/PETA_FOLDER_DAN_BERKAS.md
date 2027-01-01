# PETA FOLDER DAN BERKAS

## Maksud
Dokumen ini mencatat peta folder dan berkas sebagai bagian dari dokumentasi teknis ekosistem PlanetBintang. Catatan disusun agar struktur, hubungan, bukti sumber, dan kebutuhan pemeliharaan dapat ditelusuri tanpa mengubah implementasi yang sudah ada.

## Cakupan
- Ruang lingkup utama: peta folder dan berkas.
- Repositori pusat pencatatan: `planetbintang/planetbintang.id`, cabang `io`.
- Repositori sumber yang relevan ditentukan berdasarkan jalur dan isi berkas yang benar-benar tersedia.
- Batas dokumen ini adalah pencatatan dan penjelasan; perubahan kode dilakukan terpisah dan harus mempertahankan fitur lama.

## Repositori rujukan
- [planetbintang.id](https://github.com/planetbintang/planetbintang.id/tree/io) — repositori pusat dokumentasi yang sedang dibangun.
- [planetbintang.putihbiru](https://github.com/planetbintang/planetbintang.putihbiru/tree/io) — repositori ekosistem utama dan komponen sistem.
- [planetbintang.io](https://github.com/planetbintang/planetbintang.io/tree/io) — repositori antarmuka, layanan, dan pengelolaan domain.
- [planetbintang.com](https://github.com/planetbintang/planetbintang.com/tree/io) — repositori sistem situs, bahasa, komponen, dan layanan.
- [PB_INTI_CIPTAAN](https://github.com/planetbintang/PB_INTI_CIPTAAN/tree/io) — repositori arsip ciptaan inti, desain, dan media.
- [PERUSAHAANBISNIS](https://github.com/planetbintang/PERUSAHAANBISNIS/tree/io) — repositori perusahaan, bisnis, dan aset terkait.

## Data yang wajib dicatat
1. Nama sistem, komponen, atau aset sebagaimana tertulis pada sumber.
2. Repositori, cabang, dan jalur berkas sumber.
3. Peran komponen dan hubungan ketergantungan yang dapat dibuktikan.
4. Format berkas, titik masuk, konfigurasi, dan antarmuka yang ditemukan.
5. Identitas versi berupa SHA commit atau SHA blob jika tersedia.
6. Status pemeriksaan: ditemukan, diperiksa sebagian, belum diuji, atau perlu konfirmasi.

## Prosedur pemeriksaan
1. Buka berkas sumber pada cabang yang tercatat.
2. Periksa isi aktual sebelum menyimpulkan fungsi.
3. Telusuri rujukan relatif, konfigurasi, dan pemanggilan antarmodul.
4. Cocokkan catatan dengan implementasi dan dokumentasi terkait.
5. Catat ketidaksesuaian sebagai temuan, bukan memperbaiki secara diam-diam.
6. Perbarui dokumen ini ketika struktur atau perilaku berubah.

## Integrasi dan hubungan
Dokumen ini terhubung dengan peta repositori, inventaris berkas, catatan integrasi, serta daftar tindak lanjut. Hubungan antarsistem hanya dinyatakan sebagai aktif apabila terdapat jalur kode, konfigurasi, atau bukti operasional yang mendukungnya.

## Kendali mutu
- Gunakan Bahasa Indonesia baku dan istilah teknis yang konsisten.
- Pertahankan nama jalur sumber secara persis.
- Jangan menyatakan pengujian berhasil tanpa hasil pengujian.
- Jangan menyimpulkan kepemilikan hukum hanya dari nama repositori atau nama berkas.
- Jangan menghapus atau menimpa berkas sumber dalam proses dokumentasi.

## Status awal
Dokumen ini merupakan catatan dasar pada saat inventarisasi. Bagian yang belum didukung bukti implementasi harus diberi penanda **perlu verifikasi** dan dilengkapi pada pembaruan berikutnya.


## Cuplikan inventaris repositori pada 28 Desember 2026

| Repositori | Cabang yang diperiksa | Entri pohon yang dikembalikan | Status inventaris |
|---|---|---:|---|
| [planetbintang.id](https://github.com/planetbintang/planetbintang.id/tree/io) | io | 12.203 | Pohon lengkap pada respons pemeriksaan |
| [planetbintang.putihbiru](https://github.com/planetbintang/planetbintang.putihbiru/tree/io) | io | 64.098 | Respons pohon ditandai terpotong; perlu penelusuran per-subfolder |
| [planetbintang.io](https://github.com/planetbintang/planetbintang.io/tree/io) | io | 93 | Pohon lengkap pada respons pemeriksaan |
| [planetbintang.com](https://github.com/planetbintang/planetbintang.com/tree/io) | io | 56.046 | Respons pohon ditandai terpotong; perlu penelusuran per-subfolder |
| [PB_INTI_CIPTAAN](https://github.com/planetbintang/PB_INTI_CIPTAAN/tree/io) | io | 36 | Pohon lengkap pada respons pemeriksaan |
| [PERUSAHAANBISNIS](https://github.com/planetbintang/PERUSAHAANBISNIS/tree/io) | io | 109 | Pohon lengkap pada respons pemeriksaan |

Angka di atas adalah jumlah entri yang dikembalikan pada pemeriksaan Git tree, bukan klaim jumlah berkas yang telah diuji satu per satu. Dua repositori dengan respons terpotong belum boleh dinyatakan memiliki inventaris final. Pemeriksaan lanjutan perlu mengambil pohon per-subfolder dan mencatat jalur, tipe, ukuran, serta SHA.

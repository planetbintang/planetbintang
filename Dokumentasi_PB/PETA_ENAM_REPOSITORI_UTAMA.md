# PETA ENAM REPOSITORI UTAMA

## Maksud
Dokumen ini mencatat peta enam repositori utama sebagai bagian dari dokumentasi teknis ekosistem PlanetBintang. Catatan disusun agar struktur, hubungan, bukti sumber, dan kebutuhan pemeliharaan dapat ditelusuri tanpa mengubah implementasi yang sudah ada.

## Cakupan
- Ruang lingkup utama: peta enam repositori utama.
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


## Identitas repositori yang diverifikasi

Seluruh repositori berikut ditemukan pada akun pemilik `planetbintang` dan cabang `io` tersedia saat pemeriksaan:

- [planetbintang.id](https://github.com/planetbintang/planetbintang.id/tree/io) — Repositori pusat untuk dokumentasi ini.
- [planetbintang.putihbiru](https://github.com/planetbintang/planetbintang.putihbiru/tree/io) — Repositori ekosistem dan sistem utama.
- [planetbintang.io](https://github.com/planetbintang/planetbintang.io/tree/io) — Repositori antarmuka, layanan, dan dokumentasi domain.
- [planetbintang.com](https://github.com/planetbintang/planetbintang.com/tree/io) — Repositori situs, komponen, dan bahasa internal.
- [PB_INTI_CIPTAAN](https://github.com/planetbintang/PB_INTI_CIPTAAN/tree/io) — Repositori ciptaan inti dan aset media.
- [PERUSAHAANBISNIS](https://github.com/planetbintang/PERUSAHAANBISNIS/tree/io) — Repositori data dan dokumentasi perusahaan bisnis.

Repositori sumber tidak diubah oleh pembangunan dokumentasi ini. Pencatatan dilakukan pada `planetbintang/planetbintang.id` cabang `io`.

## Hasil inventaris repositori pada 28 Desember 2026

Pemeriksaan dilakukan pada cabang `io`. Angka berikut adalah hasil pohon Git yang berhasil dibaca pada saat audit, bukan klaim jumlah keseluruhan permanen.

| Repositori | Hasil pemeriksaan | Catatan |
|---|---:|---|
| `planetbintang.id` | 12.287 berkas | Termasuk 150 berkas dokumentasi di `Dokumentasi_PB/`. |
| `PB_INTI_CIPTAAN` | 31 berkas | Ditemukan 19 gambar; inventaris visualnya dicatat pada dokumen khusus. |
| `planetbintang.io` | 81 berkas | Ditemukan satu gambar pada `√PB/TAMPILANMENU.jpg`. |
| `PERUSAHAANBISNIS` | 103 berkas | Ditemukan tiga gambar. |
| `planetbintang.putihbiru` | Hasil pohon terpotong | GitHub mengembalikan penanda `truncated=true`; jumlah dan daftar lengkap belum dapat dipastikan dari hasil ini. |
| `planetbintang.com` | Hasil pohon terpotong | GitHub mengembalikan penanda `truncated=true`; jumlah dan daftar lengkap belum dapat dipastikan dari hasil ini. |

### Batas audit

- Semua repositori di atas ditemukan pada akun `planetbintang` dengan cabang `io`.
- Inventaris yang terpotong tidak boleh dipakai untuk menyatakan jumlah berkas total.
- Daftar gambar dari repositori selain `PB_INTI_CIPTAAN` perlu diperluas pada audit media tersendiri.
- Dokumentasi ini hanya membaca sumber. Tidak ada berkas atau konfigurasi pada lima repositori sumber yang diubah.
- Perubahan dokumentasi diterapkan hanya pada `planetbintang/planetbintang.id`, cabang `io`.

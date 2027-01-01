# PETA HUBUNGAN GAMBAR DENGAN KOMPONEN SISTEM PB

**Repositori sumber:** [PB_INTI_CIPTAAN](https://github.com/planetbintang/PB_INTI_CIPTAAN/tree/io) · cabang `io`  
**Repositori dokumentasi:** `planetbintang/planetbintang.id` · cabang `io`

## Tujuan
Dokumen ini menghubungkan aset gambar yang tersimpan di PB_INTI_CIPTAAN dengan kelompok ciptaan dan dokumentasi sistem yang membahasnya. Pemetaan ini berfungsi sebagai rujukan penelusuran, bukan pernyataan bahwa gambar menjalankan fungsi perangkat lunak.

## Sumber inventaris
Inventaris gambar lengkap dicatat pada [INVENTARIS GAMBAR PB INTI CIPTAAN](./INVENTARIS_GAMBAR_PB_INTI_CIPTAAN.md). Pemeriksaan pohon Git menemukan 19 berkas gambar: 18 JPG dan 1 PNG. Inventaris tersebut mencatat nama, jalur, ukuran byte, SHA blob, serta uraian visual untuk setiap gambar.

## Pemetaan aset yang relevan
- **Rancangan antarmuka desktop:** gambar dalam folder `DESAIN_PROJEK` yang memperlihatkan susunan jendela, menu, bidang pencarian, dan area kerja.
- **Rancangan papan ketik:** gambar yang memperlihatkan kelompok tombol angka, tanda baca, huruf, simbol, dan anotasi fungsi.
- **Rancangan alfabet dan simbol:** gambar dalam folder cadangan teks dan bahasa yang memperlihatkan karakter rancangan serta pemetaan visual.
- **Rancangan kalender:** berkas `WAKTUKALENDER.jpg` yang memperlihatkan tata letak kalender.
- **PBPUSATBOARD.jpg:** aset yang berada di akar repositori PB_INTI_CIPTAAN; SHA blob yang diperiksa adalah `5e6a92c412527fc171d7b16ee732c2105b44c6e1`.

## Aturan hubungan gambar dan sistem
1. Hubungkan gambar ke sistem hanya berdasarkan label atau unsur visual yang benar-benar terlihat.
2. Jangan menyimpulkan bahwa diagram merupakan arsitektur yang sudah berjalan.
3. Simpan jalur sumber asli dan jangan mengganti aset sumber ketika membuat dokumentasi.
4. Bedakan gambar sumber, hasil olahan, pratinjau, dan salinan publik.
5. Catat dimensi, ukuran, format, serta sidik berkas dari metadata aktual.
6. Jika gambar memuat teks yang tidak terbaca, tandai sebagai belum ditranskripsikan.
7. Jika hubungan dengan kode belum terbukti, gunakan status perlu verifikasi.
8. Setiap perubahan gambar harus ditautkan ke versi dan komit sumber.

## Batas informasi
Dokumentasi visual menjelaskan apa yang tampak pada gambar. Dokumentasi tidak membuktikan status legal, hak eksklusif, sertifikasi, pendaftaran ciptaan, atau implementasi teknis. Semua klaim tersebut memerlukan bukti terpisah yang sah.

## Pemeriksaan
- [ ] Setiap gambar memiliki satu entri inventaris.
- [ ] Jalur sumber dan SHA blob dapat ditelusuri.
- [ ] Deskripsi tidak menambahkan makna yang tidak terlihat.
- [ ] Pemetaan sistem membedakan rancangan dan implementasi.
- [ ] Perubahan inventaris diperbarui bersama indeks dokumentasi.

**Status:** dokumentasi pemetaan visual; bukan pengesahan hukum atau sertifikasi.

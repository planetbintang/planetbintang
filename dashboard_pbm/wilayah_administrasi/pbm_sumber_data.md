# Sumber dan standar data wilayah administrasi PBM

## Ruang lingkup

Berkas ini menjadi catatan sumber, standar kode, dan aturan validasi untuk direktori `dashboard_pb/wilayah_administrasi/` pada repositori `planetbintang/PBM_pusatbelanja_media`.

Hierarki yang digunakan:

1. Provinsi
2. Kabupaten atau kota
3. Kecamatan
4. Desa atau kelurahan

## Rujukan resmi

- Keputusan Menteri Dalam Negeri Nomor 300.2.2-2138 Tahun 2025 tentang Pemberian dan Pemutakhiran Kode, Data Wilayah Administrasi Pemerintahan, dan Pulau.
- Keputusan Menteri Dalam Negeri Nomor 300.2.2-2430 Tahun 2025 sebagai perubahan atas keputusan tersebut.
- Naskah dan lampiran dapat diperiksa melalui JDIH/BPK: https://peraturan.bpk.go.id/Details/322942/keputusan-mendagri-no-nomor-30022-2138-tahun
- Lampiran perubahan tahun 2025: https://peraturan.bpk.go.id/Download/384720/Kepmendagri%20Nomor%20300.2.2-2430%20Tahun%202025.pdf

## Aturan penamaan PBM

- Semua folder dan berkas baru di dalam direktori ini diawali `pbm_`.
- Nama menggunakan bahasa Indonesia, huruf kecil, dan garis bawah sebagai pemisah.
- Tidak menggunakan tanda hubung atau angka urutan pada nama folder dan berkas.
- Setiap folder wilayah memiliki berkas `pbm_indeks.html`.
- Kode wilayah resmi disimpan sebagai identitas data, bukan sebagai pengganti nama wilayah.
- Tautan indeks harus relatif terhadap lokasi berkas dan mengarah ke berkas yang benar-benar tersedia.

## Format kode

- Provinsi: 2 digit.
- Kabupaten/kota: 4 digit.
- Kecamatan: 6 digit.
- Desa/kelurahan: 10 digit.

Kode harus disimpan sebagai teks agar angka nol di depan tidak hilang.

## Rekapitulasi provinsi

Berkas `pbm_rekapitulasi_provinsi.csv` memuat kode provinsi dan jumlah kabupaten, kota, kecamatan, kelurahan, serta desa berdasarkan tabel rekapitulasi pada lampiran perubahan tahun 2025. Jumlah kategori kabupaten dan kota pada dokumen sumber dipertahankan terpisah; jangan menjumlahkannya menjadi angka total tanpa memperhitungkan klasifikasi administrasi khusus.

## Status kelengkapan

Indeks 38 provinsi telah tersedia. Keberadaan indeks provinsi tidak otomatis membuktikan seluruh rincian tingkat kabupaten/kota, kecamatan, desa, dan kelurahan telah selesai. Setiap tingkat harus divalidasi terhadap kode induk dan daftar resmi sebelum diberi status lengkap.

## Pemeriksaan wajib

1. Kode provinsi pada setiap kabupaten/kota harus cocok dengan induknya.
2. Kode kabupaten/kota pada setiap kecamatan harus cocok dengan induknya.
3. Kode kecamatan pada setiap desa/kelurahan harus cocok dengan induknya.
4. Tidak boleh ada kode ganda.
5. Tidak boleh ada tautan menuju berkas yang belum dibuat.
6. Nama desa dan kelurahan harus mempertahankan tipe administrasi sesuai sumber.
7. Perubahan data harus dicatat bersama nomor keputusan, tanggal rujukan, dan waktu pembaruan.


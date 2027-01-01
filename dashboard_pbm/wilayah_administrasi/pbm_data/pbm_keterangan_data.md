# Data Induk Wilayah Administrasi PBM

Direktori ini menyimpan data induk berformat CSV untuk hierarki wilayah Indonesia.

## Berkas data

| Berkas | Jumlah rekaman |
|---|---:|
| pbm_data_provinsi.csv | 38 |
| pbm_data_kabupaten_kota.csv | 514 |
| pbm_data_kecamatan.csv | 7.285 |
| pbm_data_desa_kelurahan.csv | 83.762 |
| **Jumlah** | **91.599** |

## Hubungan kode

- Kode provinsi: 2 digit.
- Kode kabupaten/kota: 4 digit dan diawali kode provinsi.
- Kode kecamatan: 6 digit dan diawali kode kabupaten/kota.
- Kode desa/kelurahan: 10 digit dan diawali kode kecamatan.

Kode disimpan sebagai teks agar nol di depan tidak hilang. Nama wilayah dipertahankan sesuai sumber data; jangan mengubah ejaan atau menggabungkan entitas hanya berdasarkan kemiripan nama.

## Rujukan dan batas validasi

Data CSV diimpor dari dataset terbuka `prodhokter/dataset-wilayah-indonesia`, yang menyatakan bersumber dari dump `cahyadsn/wilayah` dan merujuk Kepmendagri Nomor 300.2.2-2138 Tahun 2025. Dataset turunan tersebut berlisensi MIT; teks lisensi sumber upstream disertakan pada `pbm_lisensi_data.txt`.

Kementerian Dalam Negeri menerbitkan perubahan melalui Keputusan Menteri Dalam Negeri Nomor 300.2.2-2430 Tahun 2025. Karena itu, rekaman ini merupakan impor dataset rujukan 2025 dan belum boleh dianggap sebagai salinan yang telah diaudit baris demi baris terhadap lampiran perubahan 2430. Lakukan pencocokan resmi sebelum menjadikan data sebagai rujukan hukum atau operasional kependudukan.

## Sumber

- Dataset: https://github.com/prodhokter/dataset-wilayah-indonesia
- Sumber upstream: https://github.com/cahyadsn/wilayah
- Rujukan perubahan resmi: https://peraturan.bpk.go.id/Download/384720/Kepmendagri%20Nomor%20300.2.2-2430%20Tahun%202025.pdf

## Pemakaian

Gunakan `pbm_penelusuran.html` pada direktori induk wilayah untuk menelusuri provinsi, kabupaten/kota, kecamatan, dan desa/kelurahan. Jangan membuat ulang kode wilayah dari nama; gunakan kode pada CSV.

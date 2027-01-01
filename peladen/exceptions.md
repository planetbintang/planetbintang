# Exceptions — Security Policy and Compliance Manager

## Tujuan
Catat pengecualian kontrol, alasan bisnis, masa berlaku, dan mitigasi.

## Halaman
- HTML: [exceptions.html](./exceptions.html)
- Menu induk: [Policies](./policies.html)

## Fitur
- Tampilan responsif desktop dan perangkat seluler.
- Navigasi relatif `./` ke seluruh sembilan modul.
- Pencarian data secara langsung.
- Tambah, ubah, dan hapus record melalui formulir.
- Penyimpanan demo pada `localStorage` browser.
- Ekspor daftar ke CSV dan ringkasan ke JSON.
- Aksi audit demo untuk memeriksa jumlah record di browser.
- Tidak mengirim data ke layanan eksternal.

## Kolom data
- Exception ID
- Control
- Business Reason
- Risk Owner
- Expiry
- Status

## Catatan integrasi
Data awal merupakan data contoh untuk demonstrasi. Ganti atau hubungkan ke API/backend organisasi sebelum digunakan sebagai sistem kepatuhan produksi. Penyimpanan lokal tidak menyediakan sinkronisasi lintas perangkat, autentikasi, atau jejak audit server.

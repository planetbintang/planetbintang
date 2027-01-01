# Penerapan Infrastruktur PB Awan √

## Status penerapan

Pusat kendali berada pada repositori `planetbintang/pb_`, cabang `io`.
Produk dikelola oleh `planetbintang` dengan identitas sistem `acctsysstorage`.
Skema logis layanan adalah `pb://`; alamat jaringan publik belum ditetapkan.

Penerapan pada tahap ini mencakup penyusunan kode, konfigurasi, pemeriksaan
kesiapan, dan petunjuk pemasangan. Ini **bukan** pernyataan bahwa VPS atau
peladen sudah aktif.

## Komponen fondasi yang tersedia

1. API Node.js dan autentikasi pemilik melalui GitHub OAuth.
2. Basis data PostgreSQL dengan skema sesi pemilik.
3. Docker Compose untuk menjalankan API dan basis data pada mesin Linux.
4. Contoh konfigurasi lingkungan dan layanan systemd.
5. Contoh konfigurasi Nginx untuk gerbang HTTPS.
6. Skrip mulai, henti, status, log, dan pencadangan.
7. Katalog layanan dan konfigurasi penyedia PB Awan.
8. Pemeriksa kesiapan lokal tanpa tindakan provisioning.

## Urutan penerapan

1. Periksa konfigurasi dan inventaris berkas dengan perintah di bawah.
2. Siapkan mesin Linux yang telah disetujui pemilik secara terpisah.
3. Pasang Docker Engine dan Docker Compose Plugin.
4. Salin `lingkungan.contoh` menjadi `.env` di mesin privat.
5. Isi rahasia OAuth dan basis data secara lokal; jangan commit `.env`.
6. Buat OAuth App dengan callback HTTPS yang sesuai.
7. Pasang domain, DNS, sertifikat TLS, firewall, dan pembatasan akses.
8. Jalankan pemeriksaan konfigurasi, lalu tinjau log dan status layanan.
9. Uji masuk pemilik, sesi, pemulihan basis data, dan pencadangan.
10. Atur meta `pb-api-base` pada `index.html` ke alamat dasar API HTTPS; biarkan kosong jika API berada pada asal situs yang sama.
11. Buka menu Hosting √, periksa koneksi, lalu uji masuk pemilik melalui GitHub.
12. Pastikan endpoint status, sesi, dan kesiapan merespons sebelum membuka operasi lain.

## Perintah pemeriksaan

Dari direktori utama hasil kloning:

```sh
node pb_layanan_awan/pb_pemeriksa_infrastruktur.js
```

Pemeriksa hanya membaca katalog, konfigurasi, dan keberadaan komponen.
Pemeriksa tidak membuat mesin, jaringan, domain, volume, akun, atau tagihan.

## Panel koneksi dan pemeriksaan sintaks

Panel `pb_layanan_awan/pb_panel_awan.js` menampilkan status API, basis data,
dan sesi pemilik. Panel tidak menyimpan token atau rahasia. Jika API memakai
subdomain terpisah, isi meta `pb-api-base` dengan alamat HTTPS API, misalnya
`https://api.domain-anda.example`. Contoh alamat ini hanya pola konfigurasi,
bukan domain yang telah dibuat.

Dari direktori `pb_peladen_mandiri`, jalankan `npm run periksa` untuk
memeriksa sintaks server, panel, dan pemeriksa infrastruktur. Pemeriksaan ini
belum menggantikan uji integrasi pada mesin peladen.

## Pengaman biaya dan data

- Penyedia belum dipilih.
- Provisioning tetap dinonaktifkan.
- Batas Rp50.000.000 per bulan adalah batas evaluasi, bukan izin belanja.
- Tidak ada sumber daya berbayar yang dibuat oleh penerapan kode ini.
- Persetujuan eksplisit atas penawaran final tetap diwajibkan sebelum provisioning.
- Rahasia hanya berada pada pengelola rahasia atau variabel lingkungan mesin.
- Tidak ada GitHub Actions, GitHub Workflows, atau penghapusan otomatis.
- Berkas dan direktori lama wajib dipertahankan kecuali ada persetujuan khusus.

## Pekerjaan yang masih memerlukan lingkungan nyata

Mesin Linux/VPS, alamat IP, domain, DNS, TLS, OAuth Client ID dan Secret,
kredensial basis data, firewall, penyimpanan cadangan, dan pengujian jaringan
belum disediakan oleh repositori. Kode tidak dapat menggantikan CPU, RAM,
disk, jaringan, atau alamat IP dari penyedia infrastruktur.

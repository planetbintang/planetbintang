# PB PELADEN MANDIRI √

## Status pembangunan

Fondasi kode dan rancangan telah ditambahkan pada repositori pusat
`planetbintang/pb_`, cabang `io`. Ini belum berarti mesin peladen
telah disewa, DNS telah diarahkan, atau layanan telah berjalan di internet.

## Identitas dan batas akses

- Identitas sistem: `acctsysstorage`.
- Nama pemilik pada antarmuka: `PBPEMILIK`.
- Identitas GitHub yang diizinkan: `planetbintang`.
- ID GitHub yang diizinkan: `290618517`.
- Autentikasi memakai GitHub OAuth dari sisi peladen.
- Tidak menaruh kata sandi, OAuth secret, maupun token pada berkas publik.
- Tidak memakai GitHub Actions, GitHub Workflows, atau Copilot.

## Arsitektur

1. Antarmuka PB yang sudah ada tetap dipertahankan.
2. `pb://` menjadi alamat logis layanan pusat.
3. API jaringan memakai HTTPS pada domain yang ditentukan pemilik.
4. Node.js 20 atau lebih baru menjalankan API.
5. PostgreSQL menyimpan hash sesi dan catatan keamanan.
6. GitHub OAuth memverifikasi akun pemilik.
7. Cookie sesi memakai HttpOnly dan SameSite=Lax; Secure aktif pada produksi.
8. Setiap aplikasi terhubung ke API pusat dan memeriksa sesi sebelum memberi akses.

## Peta layanan logis

| Alamat logis | Rute API | Kegunaan |
| --- | --- | --- |
| `pb://` | `/api/pb/status` | Status pusat |
| `pb://auth` | `/api/auth/github` | Memulai autentikasi |
| `pb://auth/sesi` | `/api/auth/sesi` | Memeriksa sesi |
| `pb://auth/keluar` | `/api/auth/keluar` | Menutup sesi |
| `pb://repositori` | Tahap berikutnya | Integrasi GitHub |
| `pb://berkas` | Tahap berikutnya | File Manager |
| `pb://hosting` | Tahap berikutnya | Pengelolaan hosting |

Alamat `pb://` belum merupakan protokol yang dikenali browser umum.
Gunakan URL HTTPS sebagai alamat jaringan, lalu petakan nama layanan
`pb://` pada konfigurasi aplikasi atau gerbang PB.

## Berkas

- `pb_peladen_mandiri/server.js`: API dan alur OAuth.
- `pb_peladen_mandiri/package.json`: manifes dependensi Node.js yang dibaca npm.
- `pb_peladen_mandiri/paket.json`: salinan katalog metadata paket berbahasa Indonesia.
- `pb_peladen_mandiri/struktur_basis_data.sql`: skema PostgreSQL.
- `pb_peladen_mandiri/lingkungan.contoh`: contoh variabel lingkungan.
- `pb_peladen_mandiri/pb_layanan.service`: contoh layanan Linux systemd.

## Persiapan mesin peladen

1. Sediakan VPS atau mesin Linux milik pemilik dengan Node.js 20+ dan PostgreSQL.
2. Arahkan domain API ke mesin tersebut dan pasang TLS/HTTPS.
3. Buat basis data dan pengguna PostgreSQL dengan izin minimum.
4. Jalankan skema `struktur_basis_data.sql`.
5. Salin `lingkungan.contoh` menjadi berkas lingkungan privat di mesin.
6. Daftarkan OAuth App pada GitHub Developer Settings.
7. Isi Client ID dan Client Secret hanya pada berkas lingkungan privat.
8. Tetapkan callback URL persis sama dengan URL yang didaftarkan.
9. Jalankan `npm install` pada direktori yang berisi `package.json`.
10. Jalankan `npm run periksa`, lalu `npm start` atau pasang unit systemd.
11. Uji status, masuk, sesi, akun yang ditolak, dan keluar sebelum integrasi aplikasi.

## Pengamanan wajib sebelum produksi

- Simpan rahasia di luar repositori dan batasi izin berkas lingkungan.
- Gunakan HTTPS, firewall, pembaruan sistem, pencadangan PostgreSQL,
  pemantauan, dan pembatasan akses administratif.
- Pastikan reverse proxy hanya dipercaya jika konfigurasi proxy benar.
- Tambahkan proteksi CSRF dan pencatatan audit sebelum membuka rute perubahan data.
- Jangan mengaktifkan operasi repositori atau penghapusan berkas melalui API
  sebelum pemeriksaan izin dan uji keamanan selesai.
- Jangan memasukkan kata sandi pemilik ke JavaScript, HTML, README, atau Git.
- Jangan menyimpan access token GitHub setelah profil diverifikasi.

## Batas implementasi tahap awal

API ini hanya menyediakan pemeriksaan kesehatan dan autentikasi pemilik.
API ini belum menjadi hosting file tanpa batas, terminal jarak jauh,
pengelola repositori penuh, ataupun penyimpanan objek. Fitur tersebut
harus ditambahkan sebagai layanan terpisah dengan izin dan batas sumber daya.

## Perintah terminal PB

Perintah berikut adalah alias operasional yang dapat dibuat pada mesin
peladen setelah pemasangan; alias tidak aktif sebelum konfigurasi selesai.

- `pb_status`: periksa status layanan.
- `pb_masuk`: buka alur autentikasi GitHub.
- `pb_sesi`: periksa sesi pemilik.
- `pb_keluar`: tutup sesi.
- `pb_log`: baca log layanan.
- `pb_cadangkan`: jalankan pencadangan basis data.

## Kebijakan perubahan

Paket ini ditambahkan sebagai direktori dan berkas baru. Berkas lama
pada repositori tidak diganti atau dihapus. Integrasi dengan halaman utama
dan repositori lain dilakukan setelah alamat HTTPS dan pengujian peladen
nyata tersedia.

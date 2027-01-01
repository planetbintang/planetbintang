# Penerapan RILEMANAJER

Antarmuka peramban adalah berkas web statis. Penyimpanan persisten dan operasi tulis memerlukan layanan Node.js di folder `server/`; GitHub Pages tidak dapat menjalankan backend tersebut.

1. Pasang Node.js versi 20 atau lebih baru.
2. Salin `.env.example` ke berkas lingkungan privat.
3. Pasang penyimpanan persisten di luar folder publik situs dan repositori Git.
4. Atur nilai rahasia `RILEMANAJER_WRITE_TOKEN`; jangan pernah memasukkan token produksi ke Git.
5. Jalankan `npm start` dari folder aplikasi, lalu jalankan `npm test`.
6. Atur proksi server untuk meneruskan `/api/rilemanajer/v1/` ke layanan Node.js pada asal yang sama dengan antarmuka. Jika layanan API berada pada alamat berbeda, sesuaikan meta `rilemanajer-api` di `interface/index.html` dan aktifkan aturan CORS yang terbatas pada domain resmi.

## Daftar API

- GET: `/health`, `/namespaces`, `/capacity`, `/objects`, `/object`, `/forms/records`.
- POST: `/objects`, `/directories`, `/forms/autofill`, `/forms/autofill-regex`, `/forms/records`.
- DELETE: `/objects`.

AUTO ISI FORM mengisi hanya kolom kosong yang mempunyai sumber identitas/konfigurasi sistem yang dikenali. Nilai yang sudah ada dipertahankan; kolom kata sandi, token, PIN, OTP, dan kredensial tidak pernah diisi atau disimpan. Kolom tanpa sumber tepercaya dibiarkan kosong untuk dilengkapi pengguna.

Penyimpanan formulir dilakukan oleh API RILEMANAJER melalui storage engine yang sama, pada namespace `applications` dengan kunci `forms/YYYY/MM/<id>.json`. Riwayat dibaca melalui `GET /forms/records?namespace=applications`. Operasi simpan memerlukan token Bearer melalui `RILEMANAJER_WRITE_TOKEN`; token hanya dimasukkan saat runtime dan tidak ditulis ke repository.

Semua operasi tulis memerlukan token Bearer yang telah dikonfigurasi. Repositori ini tidak menyediakan disk server, kredensial, DNS, TLS, atau mesin produksi secara otomatis. Kapasitas diukur dari sistem berkas yang benar-benar terpasang dan kuota logis yang dikonfigurasi; kapasitas fisik tidak boleh direkayasa.


## Integrasi seluruh formulir dan regex

Berkas root `auto-isi-form.js` dan `auto-isi-form.css` dipasang pada halaman utama dan halaman RILEMANAJER. Adapter memindai formulir yang sudah ada maupun formulir yang dimuat dinamis, termasuk iframe same-origin yang dapat diakses. Setiap formulir mendapat tindakan AUTO ISI, AUTO ISI REGEX, dan SIMPAN KE DATABASE tanpa mengganti handler submit asli. Formulir lintas-origin tidak dapat diakses oleh browser karena batas keamanan same-origin.

AUTO ISI REGEX memakai pola nama, label, ID, placeholder, autocomplete, dan aria-label. Aturan khusus dapat disediakan melalui `window.PB_AUTO_ISI_REGEX_RULES` sebagai array `{pattern, value, source}`. Pola dibatasi panjang dan konstruksi berisiko; tidak memakai `eval`. Nilai yang sudah terisi dan kolom rahasia tidak diubah. Penyimpanan dilakukan hanya setelah pengguna menekan tombol SIMPAN KE DATABASE.

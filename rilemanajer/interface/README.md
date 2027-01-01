# Antarmuka RILEMANAJER

Antarmuka pengelola berkas berbasis web untuk PlanetBintang `.L/`.

## Ketentuan layanan

Antarmuka memakai API RILEMANAJER pada `/api/rilemanajer/v1`:

- `GET /objects?namespace=&path=` menampilkan daftar berkas dan folder.
- `GET /capacity?namespace=` menampilkan penggunaan, kuota, dan sisa kapasitas terukur.
- `GET /namespaces` menampilkan ruang penyimpanan yang tersedia.
- `GET /object?namespace=&key=` mengunduh berkas.
- `POST /objects` menerima unggahan berkas berformat multipart.
- `POST /directories` menerima data JSON untuk membuat folder.
- `DELETE /objects` menerima data JSON untuk menghapus berkas.

Operasi tulis memerlukan kunci akses yang dikirim melalui header Bearer. Antarmuka hanya menyimpan kunci tersebut selama halaman masih terbuka. Jika API belum diterapkan, antarmuka menampilkan status tidak tersedia; antarmuka tidak membuat data, kapasitas, atau keberhasilan palsu.

## Teknologi

HTML, CSS, JavaScript modul ES, Fetch API, FormData, dan Manifest Aplikasi Web. Aplikasi ini tidak menggunakan berkas eksekusi Windows atau paket aplikasi macOS.

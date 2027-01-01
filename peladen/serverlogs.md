# Server Logs Viewer

Panel pemantauan log bergaya putih-biru untuk PlanetBintang `.L`.

## Berkas
- `serverlogs.html` — halaman mandiri; HTML, CSS, dan JavaScript berada di satu file.
- `serverlogs.md` — dokumentasi menu, fungsi, dan kontrak integrasi.

## Menu dan fungsi
- **Access Log, Error Log, PHP Log, Apache Log, MySQL Log**: pergantian kategori log.
- **Auto-scroll**: hidup/matikan pengguliran otomatis.
- **Filter by IP**: pencarian alamat IP.
- **Date Range**: semua tanggal, hari ini, 24 jam, atau 7 hari.
- **Level**: Debug, Info, Warning, Error.
- **Status Code**: kelompok 2xx, 3xx, 4xx, 5xx.
- **URL Pattern** dan **Kata kunci**: penyaringan endpoint/pesan.
- **Detail Log Terpilih**: timestamp, IP, method, status, ukuran, URL, user-agent, dan pesan.
- **Requests/hour, Error rate, Top URLs, Top IPs**: ringkasan visual dari data yang dimuat.
- **Refresh, Pause/Resume, Download, Clear, Export TXT/CSV/JSON**.
- **Log Rotation Settings**: preferensi lokal ukuran, jumlah arsip, dan periode.

## Integrasi data
Halaman ini berjalan sebagai static site dan memuat contoh data lokal. GitHub Pages tidak dapat membaca file log dari mesin Apache, PHP, atau MySQL dan tidak dapat menjalankan rotasi maupun menghapus log server. Untuk data produksi, buat backend/API yang terautentikasi dan batasi izin baca/tulis. Jangan menaruh token, kredensial, atau endpoint privat dalam JavaScript publik.

Kontrak integrasi yang disarankan:
- `GET /api/server-logs?type=access&from=...&to=...` — mengembalikan array JSON log.
- `POST /api/server-logs/import` — impor log setelah validasi ukuran dan format.
- `POST /api/server-logs/rotation` — mengubah konfigurasi rotasi dengan otorisasi admin.
- Operasi hapus log server harus memerlukan peran admin, konfirmasi eksplisit, audit trail, dan kebijakan retensi.

Objek log yang dikenali: `timestamp`, `level`, `ip`, `method`, `status`, `size`, `url`, `agent`, `message`, `type`.

JavaScript menyediakan `window.ServerLogsViewer.importLogs(array)` untuk memasukkan array log ke tampilan yang sedang terbuka.

## Membuka
`https://planetbintang.github.io/.L/serverlogs.html`

## Batasan keamanan
Tombol Clear hanya membersihkan data yang dimuat pada halaman di browser; tidak menghapus log server. Pengaturan rotasi hanya tersimpan di localStorage browser, bukan mengubah konfigurasi sistem operasi. Integrasi produksi harus dilakukan melalui backend yang aman.

# Planetbintang — Report & Analytics Settings

Aplikasi frontend statis dengan 12 halaman menu. Buka `dashboard.html` melalui browser atau jalankan dari web server lokal.

## Struktur
- `dashboard.html` sampai `real-time.html`: setiap halaman memuat HTML, CSS, dan JavaScript.
- File `.md` pasangan setiap halaman: dokumentasi fungsi dan cara penggunaan.
- Navigasi antarhalaman menggunakan tautan relatif `./nama-file.html`.

## Menu
- [Dashboards](./dashboard.html) — Ringkasan visual laporan, tren, dan indikator utama.
- [Custom Reports](./custom-reports.html) — Membuat laporan berdasarkan sumber data, metrik, filter, dan rentang tanggal.
- [Scheduled Reports](./scheduled-reports.html) — Mengatur pengiriman laporan otomatis berdasarkan jadwal.
- [Data Sources](./data-sources.html) — Mengelola koneksi dan status sumber data.
- [Metrics](./metrics.html) — Mendefinisikan metrik dan rumus pengukuran.
- [KPIs](./kpis.html) — Menentukan target, ambang batas, dan pencapaian KPI.
- [Charts](./charts.html) — Membuat visualisasi Bar, Line, dan Pie.
- [Export Formats](./export-formats.html) — Mengatur format ekspor PDF, Excel, dan CSV.
- [Sharing](./sharing.html) — Membagikan laporan melalui tautan dan pengaturan akses.
- [Permissions](./permissions.html) — Mengelola peran dan izin pengguna.
- [Templates](./templates.html) — Memakai dan mengelola templat laporan.
- [Real-time](./real-time.html) — Memantau pembaruan data dan aktivitas secara langsung.

## Penyimpanan dan batasan
Data disimpan di `localStorage` browser pada perangkat yang sama. Ini adalah implementasi frontend mandiri: koneksi database/API, pengiriman email terjadwal, autentikasi, izin server, sinkronisasi lintas perangkat, serta ekspor PDF/Excel native memerlukan backend atau layanan tambahan. Tombol PDF memakai dialog cetak browser; CSV dapat diunduh dan dibuka di Excel.

## Menjalankan
Buka `dashboard.html`, atau sajikan folder ini melalui server statis. Jangan gunakan data rahasia sebelum menambahkan autentikasi dan backend yang aman.
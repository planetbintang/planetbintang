# Cron Jobs & Task Scheduler — PlanetBintang

Folder: `planetbintang/.L/`

## File
- `cron-jobs.html` — aplikasi satu halaman, seluruh HTML, CSS, dan JavaScript berada dalam satu file.
- `cron-jobs.md` — dokumentasi penggunaan dan integrasi.

## Menu
**Scheduled Tasks, Cron Jobs, Queues, Workers, Retries, Logs, Monitoring, Triggers, Dependencies, Priorities, Timeouts, History**.

## Fitur
- Membuat, mengubah, menghapus, menjeda, melanjutkan, meminta run job, dan meminta retry untuk job berstatus Failed.
- Pengaturan cron expression, tipe jadwal, queue, prioritas, timeout, dan retry.
- Pengaturan queue default, jumlah worker, retry attempts, retry delay, dan timeout default.
- Ringkasan status, tampilan worker, log, monitoring, riwayat, trigger, dan dependency.
- Export dan import seluruh konfigurasi/data JSON.
- Penyimpanan data demo di browser melalui `localStorage` dengan key `pb-cron-data`.
- Layout responsif untuk desktop dan perangkat seluler.
- Menggunakan `<base href="./">` dan endpoint contoh relatif `./` agar mudah dipasang di dalam folder `.L/`.

## Menjalankan
Buka `cron-jobs.html` di browser atau sajikan folder ini melalui web server statis. Tidak membutuhkan library eksternal.

## Integrasi backend produksi
Versi ini merupakan frontend dengan penyimpanan browser dan simulasi permintaan run. Browser tidak dapat menjalankan shell script, menjaga cron saat halaman ditutup, mengelola worker server, atau menjamin retry terjadwal. Tombol **Run** saat ini mencatat simulasi ke log.

Kontrak API relatif yang disarankan (belum tersedia sampai backend dibuat):

| Operasi | Endpoint contoh |
|---|---|
| Daftar job | `./api/cron/jobs` |
| Buat job | `./api/cron/jobs` (`POST`) |
| Ubah job | `./api/cron/jobs/:id` (`PUT`) |
| Hapus job | `./api/cron/jobs/:id` (`DELETE`) |
| Run sekarang | `./api/cron/jobs/:id/run` (`POST`) |
| Pause/resume | `./api/cron/jobs/:id/status` (`PATCH`) |
| Queue config | `./api/cron/queues/config` |
| Worker status | `./api/cron/workers` |
| Logs/history | `./api/cron/logs`, `./api/cron/history` |

Implementasikan autentikasi, otorisasi, validasi cron, allowlist command, audit log, dan proteksi CSRF di server. Jangan menerima command shell bebas dari pengguna tanpa kontrol keamanan.

## Struktur
```text
planetbintang/
└── .L/
    ├── cron-jobs.html
    └── cron-jobs.md
```

# System Health & Diagnostics

Dashboard monitoring dan diagnostik sistem. File UI utama: [system-health.html](./system-health.html).

## Menu

1. **Overview** — ringkasan CPU, memory, disk, network, status layanan, lima error terbaru, uptime, dan response time.
2. **CPU** — pemakaian prosesor, load average, jumlah core, suhu, dan grafik historis.
3. **Memory** — RAM terpakai/tersedia, persentase penggunaan, swap, dan grafik.
4. **Disk** — kapasitas volume, disk I/O, filesystem, mount point, dan status.
5. **Network** — throughput upload/download, latency, packet loss, dan interface.
6. **Services** — status layanan dan aksi start/restart simulasi.
7. **Processes** — daftar proses, pencarian, pengurutan CPU/memory/nama, PID, dan status.
8. **Errors** — daftar error, filter level, dan pencarian pesan.
9. **Uptime** — availability, uptime sesi, riwayat downtime, dan response time.
10. **Alerts** — pengaturan ambang CPU, memory, dan disk; tersimpan di localStorage browser.
11. **Benchmarks** — tes indikatif CPU, memory, dan storage berbasis browser.
12. **Logs** — pencarian/filter log dan ekspor CSV.

## Tombol Overview

- **Run Diagnostics**: menjalankan pemeriksaan simulasi dan memperbarui metrik.
- **Clear Cache**: membersihkan cache lokal/session untuk modul ini.
- **Restart Services**: mengubah status layanan pada simulasi UI.
- **View Full Report**: membuka tampilan Logs.
- **Save**: mengunduh laporan teks dan menyimpan salinan terakhir di localStorage.

## Integrasi relatif

- Halaman utama: `./system-health.html`
- Dokumentasi: `./system-health.md`
- Navigasi antar-menu memakai hash relatif, misalnya `./system-health.html#cpu`, `#memory`, atau `#logs`.
- Tautan dokumentasi di UI menggunakan `./system-health.md`.

## Instalasi

Simpan kedua file ini pada folder `.L/` di root project. Buka `./system-health.html` melalui web server statis atau server aplikasi. Tidak memerlukan library eksternal.

## Kontrak integrasi backend

Versi ini adalah **frontend demonstrasi**: nilai metrik dan data layanan/log sebagian berupa contoh/simulasi. Tombol tidak menjalankan perintah server atau mengelola proses OS sungguhan.

Untuk produksi, ganti data simulasi dengan API backend terautentikasi, misalnya:

- `GET ./api/health/overview`
- `GET ./api/health/cpu`
- `GET ./api/health/memory`
- `GET ./api/health/disk`
- `GET ./api/health/network`
- `GET ./api/health/services`
- `GET ./api/health/processes`
- `GET ./api/health/errors`
- `GET ./api/health/logs`
- `POST ./api/health/diagnostics`
- `POST ./api/health/cache/clear`
- `POST ./api/health/services/restart`

Endpoint di atas adalah rancangan kontrak, bukan endpoint yang sudah tersedia. Batasi aksi administratif dengan autentikasi, otorisasi berbasis peran, CSRF protection, audit log, validasi input, dan allowlist service. Jangan pernah menerima shell command mentah dari browser.

## Kustomisasi

- Ubah warna pada CSS variables di `:root`.
- Ubah interval refresh pada `setInterval(..., 5000)`.
- Ubah ambang default pada input Alerts.
- Tambahkan endpoint backend sesuai infrastruktur dan skema metrik aktual.

## Catatan

Angka pada gambar referensi dipakai sebagai nilai awal tampilan. Data live harus dipasok backend monitoring. Benchmark browser tidak setara dengan benchmark hardware/server.

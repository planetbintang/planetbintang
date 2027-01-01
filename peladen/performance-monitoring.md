# Performance Monitoring Dashboard

Dashboard performa PlanetBintang dengan tampilan responsif putih-biru dan aksen cyan.

## Menu dan panel
- **Uptime** — lama proses layanan berjalan.
- **Active Connections** — koneksi aktif dibanding batas koneksi.
- **Cache Hit Rate** — rasio cache Redis/Memcached.
- **PHP-FPM Process Manager** — ringkasan proses idle dan aktif.
- **Apache Workers** — ringkasan worker idle, busy, dan starting.
- **Top Slow URLs** — daftar URL dengan waktu respons tertinggi.
- **Resource Share** — distribusi CPU, memory, dan network.
- **Request Rate** — permintaan per interval.
- **Requests per Second** — throughput permintaan.
- **CPU Usage**, **Memory Usage**, **Disk I/O**, **Network Traffic** — tren sumber daya.
- **Response Time** — tren waktu respons.
- **Bandwidth Usage** — pemakaian bandwidth.
- **Database Query Performance** — slow queries dan queries per second.
- **Performance Alerts** — peringatan berdasarkan ambang CPU dan cache.

## Integrasi relatif `./`
Halaman memanggil endpoint JSON relatif `./api/performance-metrics`. Contoh bentuk respons:

```json
{
  "uptime": "42d 18h",
  "connections": 1640,
  "connectionLimit": 2000,
  "cache": 91,
  "cpu": 72,
  "memory": 68,
  "disk": 44,
  "network": 61,
  "slowQueries": 655,
  "qps": 303
}
```

Backend harus menyediakan endpoint tersebut dan mengumpulkan metrik aktual dari server. Tanpa endpoint, halaman memakai data contoh; angka demo tidak boleh dianggap sebagai kondisi server sebenarnya. GitHub Pages hanya menyajikan frontend statis dan tidak dapat membaca proses PHP-FPM, Apache, database, atau filesystem server secara langsung.

## Fitur antarmuka
- Refresh manual dan pembaruan otomatis tiap 60 detik.
- Pilihan rentang 1h, 24h, 7d, dan 30d untuk integrasi backend.
- Ekspor snapshot metrik ke CSV.
- Peringatan visual untuk CPU tinggi (>=85%) dan cache rendah (<85%).
- Layout responsif untuk desktop dan ponsel.

## Lokasi
- `performance-monitoring.html` — HTML, CSS, dan JavaScript dalam satu file.
- `performance-monitoring.md` — dokumentasi dan kontrak integrasi API.

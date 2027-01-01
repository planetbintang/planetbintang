# Performance Monitoring Dashboard — PlanetBintang

Menu pemantauan performa sistem pada `planetbintang/.L`.

- Halaman: [`./PerformanceMonitoring.html`](./PerformanceMonitoring.html)
- Navigasi layanan menggunakan tautan relatif `./`.
- Antarmuka responsif putih-biru dengan kartu metrik dan grafik SVG.
- Ringkasan: Uptime, Active Connections, Cache Hit Rate, Requests per Second.
- PHP-FPM Process Manager: Idle dan Active/Busy.
- Apache Workers: Idle dan Busy/Starting.
- Top Slow URLs dan Resource Distribution.
- Grafik CPU Usage, Memory Usage, Disk I/O, Network Traffic, Request Rate, Response Time, dan Bandwidth Usage.
- Database Query Performance: Slow Queries, Queries per Second, dan Avg Query Time.
- Performance Alerts dengan ambang CPU yang dapat diubah.
- Pilihan periode tampilan: 1h, 24h, 7d, dan 30d.
- Tombol Refresh, Jalankan Simulasi, dan Export CSV.
- Integrasi backend: tombol Hubungkan membaca endpoint JSON yang dimasukkan pengguna.

## Format endpoint JSON

Endpoint backend harus mengembalikan JSON dengan field numerik opsional berikut. Objek dapat diletakkan langsung di root atau di dalam `metrics`.

```json
{
  "metrics": {
    "cpu": 38,
    "memory": 34,
    "disk": 42,
    "network": 58,
    "connections": 1284,
    "cacheHitRate": 91.8,
    "requestsPerSecond": 303,
    "qps": 303,
    "slowQueries": 655,
    "responseTime": 42
  }
}
```

## Catatan operasional dan keamanan

- Saat endpoint belum dikonfigurasi, halaman menggunakan data demo lokal; angka tersebut bukan telemetri server sesungguhnya.
- Endpoint produksi harus memakai HTTPS, autentikasi backend yang sesuai, pembatasan akses, dan kebijakan CORS yang benar.
- Jangan menaruh API key, password, token, atau private key di HTML/JavaScript sisi browser.
- Data grafik saat ini berupa sampel tren lokal; integrasi histori lengkap memerlukan API backend.
- Navigasi terkait: [Application](./Application.html), [Database](./Database.html), [Cache](./Cache.html), [Logs](./Logs.html), [Config](./Config.html), dan [Documentation](./Documentation.html).

# Cache & Performance Settings

Modul pengelolaan cache dan optimasi performa PlanetBintang.

## Menu

1. **Redis Cache** — mengaktifkan cache, memilih driver Redis/Memcached/File, TTL default, batas ukuran, strategi purge, dan parameter koneksi Redis.
2. **CDN** — memilih CloudFlare, AWS CloudFront, Fastly, Bunny CDN, atau provider kustom; mengatur URL CDN/origin dan sinkronisasi.
3. **Compression** — mengatur Gzip dan Brotli.
4. **Minification** — mengatur minifikasi CSS, JavaScript, HTML, mode aman/agresif, serta pengecualian path.
5. **Lazy Loading** — lazy load gambar dan iframe, placeholder, threshold, dan selector pengecualian.
6. **Database Cache** — cache query, TTL, pembersihan otomatis, batas entri, dan tabel pengecualian.
7. **Object Cache** — cache objek, TTL, grup cache, grup pengecualian, dan batas memori.
8. **Page Cache** — cache halaman, TTL, variasi perangkat, cache pengguna login, dan URL pengecualian.
9. **TTL Settings** — TTL default, aset statis, halaman dinamis, dan respons API (detik).
10. **Purge Rules** — strategi Manual/Auto/LRU, purge saat konten diperbarui/dihapus, dan purge URL tertentu.
11. **Warm-up** — jadwal warm-up, daftar URL, concurrency, dan pemicu warm-up.
12. **Benchmarks** — pengukuran cache hit rate, rata-rata response time, dan page load.

## Integrasi

- File halaman: `cache-performance.html` (HTML, CSS, dan JavaScript dalam satu file).
- Semua rute halaman menggunakan path relatif; endpoint API default: `./api/cache`.
- Endpoint backend yang diharapkan:
  - `POST ./api/cache/settings` — menyimpan konfigurasi.
  - `POST ./api/cache/purge` — membersihkan semua cache atau URL tertentu.
  - `POST ./api/cache/benchmark` — mengembalikan `{ "hitRate": 94, "responseMs": 45, "pageLoadSeconds": 1.2 }`.
  - `POST ./api/cache/cdn/test` dan `POST ./api/cache/cdn/sync`.
  - `POST ./api/cache/warmup`.
- Jika endpoint belum tersedia, UI tetap dapat digunakan dalam mode demo. Konfigurasi disimpan ke `localStorage` browser dengan key `planetbintang.cachePerformance`; purge, CDN, warm-up, dan benchmark server tidak diklaim berhasil sebelum backend merespons sukses.

## Catatan keamanan dan produksi

- Terapkan autentikasi dan otorisasi administrator untuk seluruh endpoint.
- Validasi nilai TTL, URL, provider, concurrency, dan ukuran cache di server.
- Lindungi endpoint purge/warm-up dari CSRF dan penyalahgunaan; gunakan rate limit serta audit log.
- Jangan pernah mengirim kredensial Redis atau token CDN ke browser. Simpan rahasia di environment server.
- Operasi cache server harus dilakukan oleh backend/infrastruktur (Redis, reverse proxy, CDN); toggle di browser hanya menyimpan preferensi sampai API terhubung.

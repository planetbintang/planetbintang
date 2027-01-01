# Object Cache

Kelola cache objek, kapasitas memori, eviction policy, TTL, dan grup yang diabaikan.

- Halaman: `object-cache.html` (HTML, CSS, JavaScript internal).
- Navigasi menggunakan path relatif `./`.
- Pengaturan lintas halaman disimpan pada localStorage `planetbintang.cachePerformance.v1`.
- Tersedia Save Settings, Export JSON, Import JSON, metrik dashboard, dan aksi modul.

## Backend
Purge cache/CDN dan operasi server memerlukan API backend terautentikasi. Jangan menyimpan secret di JavaScript browser.

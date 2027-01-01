# TTL Settings

Atur TTL default serta masa berlaku HTML, aset, gambar, API, dan respons 404.

- Halaman: `ttl-settings.html` (HTML, CSS, JavaScript internal).
- Navigasi menggunakan path relatif `./`.
- Pengaturan lintas halaman disimpan pada localStorage `planetbintang.cachePerformance.v1`.
- Tersedia Save Settings, Export JSON, Import JSON, metrik dashboard, dan aksi modul.

## Backend
Purge cache/CDN dan operasi server memerlukan API backend terautentikasi. Jangan menyimpan secret di JavaScript browser.

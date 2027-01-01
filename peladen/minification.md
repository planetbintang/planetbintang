# Minification

Atur minifikasi CSS, JavaScript, HTML, penggabungan aset, dan pengecualian.

- Halaman: `minification.html` (HTML, CSS, JavaScript internal).
- Navigasi menggunakan path relatif `./`.
- Pengaturan dibagi lintas halaman pada localStorage `planetbintang.cachePerformance.v1`.
- Tersedia Save Settings, Export JSON, Import JSON, metrik dashboard, dan Purge Cache simulasi.

## Backend
Purge Redis/CDN dan perubahan server memerlukan API backend terautentikasi. Jangan simpan secret pada JavaScript browser.

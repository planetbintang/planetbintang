# Plugin & Extensions Settings Interface

Panel pengelolaan ekstensi untuk proyek PlanetBintang. Implementasi antarmuka berada di \`plugin-extensions-settings.html\` (HTML, CSS, dan JavaScript dalam satu file).

## Menu
- **Installed** — daftar plugin terpasang, status aktif, detail, izin, dependensi, aktivasi/nonaktifkan, pembaruan, dan uninstall.
- **Available** — katalog ekstensi contoh yang dapat ditambahkan.
- **Updates** — daftar versi yang tertinggal dan aksi Update / Update all.
- **Categories** — filter berdasarkan Security, Analytics, SEO, Utility, Commerce, dan Developer.
- **Developers** — area profil dan panduan developer.
- **API** — status akses API dan pembuatan kunci demo lokal.
- **Permissions** — kontrol izin plugin.
- **Hooks** — daftar hook, prioritas, dan toggle aktif.
- **Settings** — auto update, notifikasi, telemetry, debug, dan sumber pihak ketiga.
- **Marketplace** — pintu masuk katalog dan panduan submit ekstensi.
- **Reviews** — rating dan alur input ulasan.
- **Changelog** — riwayat perubahan versi.

## Integrasi
- File ini mandiri dan menggunakan navigasi internal tanpa dependensi library eksternal.
- Tautan relatif proyek menggunakan pola \`./\`; tautan menu lintas halaman dapat ditambahkan mengikuti pola yang sama.
- Data demonstrasi disimpan pada \`localStorage\` dengan key \`pb-plugin-center\`.
- Tombol Export data mengunduh konfigurasi JSON lokal.
- Nama file dan menu mengikuti label pada referensi desain.

## Catatan implementasi
Fungsi install, marketplace, developer registration, API, dan hooks pada versi ini adalah interaksi sisi browser/demo. Operasi nyata seperti pemasangan paket, validasi server, autentikasi API, dan eksekusi hook membutuhkan endpoint backend, sistem otorisasi, serta sandbox plugin. Jangan menganggap API key demo sebagai kredensial produksi.

## Lokasi
\`/.L/plugin-extensions-settings.html\`  
\`/.L/plugin-extensions-settings.md\`

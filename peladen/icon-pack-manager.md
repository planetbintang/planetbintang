# Icon Pack Manager — PlanetBintang

Aplikasi modal personalisasi paket ikon untuk PlanetBintang .L.

## Fitur
- Galeri paket: Rounded, Flat, 3D, Colorful, Minimalist, Gaming, dan Custom.
- Pratinjau serta penerapan paket pada tampilan aplikasi.
- Download paket konfigurasi JSON, pemeriksaan update katalog lokal, dan refresh.
- Backup konfigurasi JSON dan restore dari file.
- Pengaturan ukuran, bentuk, grid, label, warna aksen, dan efek neon.
- Cache pratinjau lokal dan katalog Icon Pack Store.
- Menu utama memakai dropdown submenu yang dapat dibuka/tutup.
- Preferensi tersimpan pada localStorage browser perangkat.

## Integrasi
- File aplikasi: `./icon-pack-manager.html`
- Modal: PBApplicationWindows / PB Modal Engine dari `application-window-manager.js` dan `√.js`.
- Launcher: grup aplikasi √ OS.

## Batas runtime
GitHub Pages adalah hosting statis. Karena itu, download/backup/restore bekerja melalui browser dan paket hanya memengaruhi pratinjau aplikasi ini. Fitur ini tidak mengubah ikon launcher Android, tidak memasang ikon sistem, dan tidak berpura-pura mengakses server katalog atau API pembaruan yang belum dikonfigurasi.

## Penyimpanan
Key localStorage: `pb.iconpack.manager.v1`.

# Font Manager — PlanetBintang

Aplikasi Font Manager untuk √ OS, dibuka di jendela modal melalui PBApplicationWindows.

## Menu dan fungsi
- Font Categories: Semua, Popular, Handwriting, Display, Serif, Sans Serif, Monospace, dan Custom.
- Font Gallery: pencarian, filter kategori, pemilihan font, dan pratinjau.
- Download Fonts: unduhan WOFF2 dari Google Fonts jika akses CORS diizinkan; stylesheet dibuka sebagai alternatif.
- System Fonts: daftar font sistem/browser untuk pratinjau.
- Custom Fonts: unggah dan hapus WOFF, WOFF2, TTF, atau OTF.
- Font Settings: ukuran, weight, spacing, style, dan teks contoh.
- Font Download, Install, Uninstall, Backup, dan Restore.

## Batasan browser
Halaman web statis tidak dapat memasang atau menghapus font pada sistem operasi. Install/Uninstall mengelola koleksi font web pada browser. Font kustom dan preferensi disimpan di localStorage; backup mengekspor JSON. Periksa lisensi font pihak ketiga sebelum distribusi.

## Integrasi
Aplikasi didaftarkan pada katalog √ OS dan dibuka menggunakan jendela modal dengan URL relatif ./fontmanager.html.

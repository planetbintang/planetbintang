# Port Availability Checker

Memeriksa endpoint HTTP/HTTPS yang dapat dijangkau browser. Pemeriksaan TCP mentah membutuhkan layanan backend.

## Lokasi
- HTML/CSS/JavaScript: `./port-availability-checker.html`
- Navigasi antarmenu: jalur relatif `./`
- Penyimpanan browser: localStorage dengan namespace `pb.port.*`

## Fitur
- Uji endpoint HTTP(S) dari browser dengan timeout.\n- Riwayat pemeriksaan tersimpan lokal.\n- Hasil browser tidak dapat memastikan status TCP mentah karena CORS dan batasan browser.

## Catatan integrasi
Data pada halaman-halaman ini berbagi namespace localStorage pada origin yang sama. Aturan firewall, NAT, dan pemindaian jaringan hanya menjadi konfigurasi lokal sampai backend yang aman dan berizin disediakan. Jangan memindai host yang bukan milik Anda atau tanpa izin.

## Penggunaan
Buka `./port-availability-checker.html` melalui GitHub Pages. Gunakan menu navigasi untuk berpindah antarmodul.
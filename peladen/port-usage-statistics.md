# Port Usage Statistics

Ringkasan port aktif, diblokir, konflik, distribusi protokol, dan layanan.

## Lokasi
- HTML/CSS/JavaScript: `./port-usage-statistics.html`
- Navigasi antarmenu: jalur relatif `./`
- Penyimpanan browser: localStorage dengan namespace `pb.port.*`

## Fitur
- Statistik Listening, Blocked, konflik, protokol, dan layanan.\n- Data berasal dari inventaris lokal.

## Catatan integrasi
Data pada halaman-halaman ini berbagi namespace localStorage pada origin yang sama. Aturan firewall, NAT, dan pemindaian jaringan hanya menjadi konfigurasi lokal sampai backend yang aman dan berizin disediakan. Jangan memindai host yang bukan milik Anda atau tanpa izin.

## Penggunaan
Buka `./port-usage-statistics.html` melalui GitHub Pages. Gunakan menu navigasi untuk berpindah antarmodul.
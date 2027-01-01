# Listening Ports Chart

Grafik batang jumlah port berdasarkan nomor dan protokol dari inventaris lokal.

## Lokasi
- HTML/CSS/JavaScript: `./listening-ports-chart.html`
- Navigasi antarmenu: jalur relatif `./`
- Penyimpanan browser: localStorage dengan namespace `pb.port.*`

## Fitur
- Grafik batang port Listening berdasarkan inventaris.\n- Data berasal dari localStorage.

## Catatan integrasi
Data pada halaman-halaman ini berbagi namespace localStorage pada origin yang sama. Aturan firewall, NAT, dan pemindaian jaringan hanya menjadi konfigurasi lokal sampai backend yang aman dan berizin disediakan. Jangan memindai host yang bukan milik Anda atau tanpa izin.

## Penggunaan
Buka `./listening-ports-chart.html` melalui GitHub Pages. Gunakan menu navigasi untuk berpindah antarmodul.
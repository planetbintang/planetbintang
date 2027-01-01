# Port Range Scanner

Antarmuka pemindaian rentang port dengan adapter backend opsional; browser statis tidak dapat melakukan TCP scan arbitrer.

## Lokasi
- HTML/CSS/JavaScript: `./port-range-scanner.html`
- Navigasi antarmenu: jalur relatif `./`
- Penyimpanan browser: localStorage dengan namespace `pb.port.*`

## Fitur
- Validasi rentang 1–65535, maksimal 2049 port per permintaan.\n- Menggunakan adapter opsional `./api/ports/scan`.\n- GitHub Pages statis tidak dapat melakukan TCP/UDP scan langsung.

## Catatan integrasi
Data pada halaman-halaman ini berbagi namespace localStorage pada origin yang sama. Aturan firewall, NAT, dan pemindaian jaringan hanya menjadi konfigurasi lokal sampai backend yang aman dan berizin disediakan. Jangan memindai host yang bukan milik Anda atau tanpa izin.

## Penggunaan
Buka `./port-range-scanner.html` melalui GitHub Pages. Gunakan menu navigasi untuk berpindah antarmodul.
# Port List Table

Mengelola inventaris port TCP/UDP, layanan, status, proses, pencarian, filter, tambah, ubah, dan hapus data.

## Lokasi
- HTML/CSS/JavaScript: `./port-list-table.html`
- Navigasi antarmenu: jalur relatif `./`
- Penyimpanan browser: localStorage dengan namespace `pb.port.*`

## Fitur
- Tambah dan hapus inventaris port TCP/UDP.\n- Cari, filter status, dan ekspor CSV.

## Catatan integrasi
Data pada halaman-halaman ini berbagi namespace localStorage pada origin yang sama. Aturan firewall, NAT, dan pemindaian jaringan hanya menjadi konfigurasi lokal sampai backend yang aman dan berizin disediakan. Jangan memindai host yang bukan milik Anda atau tanpa izin.

## Penggunaan
Buka `./port-list-table.html` melalui GitHub Pages. Gunakan menu navigasi untuk berpindah antarmodul.
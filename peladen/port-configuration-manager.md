# Port Configuration Manager

Dashboard pusat untuk memantau daftar port, konflik, ketersediaan, firewall, NAT, pemindaian, grafik, dan statistik.

## Lokasi
- HTML/CSS/JavaScript: `./port-configuration-manager.html`
- Navigasi antarmenu: jalur relatif `./`
- Penyimpanan browser: localStorage dengan namespace `pb.port.*`

## Fitur
- Dashboard ringkasan inventaris dan konflik.\n- Pintasan ke seluruh modul.\n- Katalog port umum.

## Catatan integrasi
Data pada halaman-halaman ini berbagi namespace localStorage pada origin yang sama. Aturan firewall, NAT, dan pemindaian jaringan hanya menjadi konfigurasi lokal sampai backend yang aman dan berizin disediakan. Jangan memindai host yang bukan milik Anda atau tanpa izin.

## Penggunaan
Buka `./port-configuration-manager.html` melalui GitHub Pages. Gunakan menu navigasi untuk berpindah antarmodul.
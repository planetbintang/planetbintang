# NAT Port Forwarding Settings

Mencatat rancangan pemetaan port internal/eksternal; penerapan ke router memerlukan API atau akses administratif.

## Lokasi
- HTML/CSS/JavaScript: `./nat-port-forwarding-settings.html`
- Navigasi antarmenu: jalur relatif `./`
- Penyimpanan browser: localStorage dengan namespace `pb.port.*`

## Fitur
- Catat pemetaan port eksternal ke IP/port internal.\n- Simpan/hapus rancangan NAT lokal.\n- Penerapan router membutuhkan API dan autentikasi yang sah.

## Catatan integrasi
Data pada halaman-halaman ini berbagi namespace localStorage pada origin yang sama. Aturan firewall, NAT, dan pemindaian jaringan hanya menjadi konfigurasi lokal sampai backend yang aman dan berizin disediakan. Jangan memindai host yang bukan milik Anda atau tanpa izin.

## Penggunaan
Buka `./nat-port-forwarding-settings.html` melalui GitHub Pages. Gunakan menu navigasi untuk berpindah antarmodul.
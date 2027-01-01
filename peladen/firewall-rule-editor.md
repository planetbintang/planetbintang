# Firewall Rule Editor

Menyusun, mengaktifkan, menonaktifkan, dan menyimpan rancangan aturan allow/block secara lokal.

## Lokasi
- HTML/CSS/JavaScript: `./firewall-rule-editor.html`
- Navigasi antarmenu: jalur relatif `./`
- Penyimpanan browser: localStorage dengan namespace `pb.port.*`

## Fitur
- Tambah/hapus aturan Allow dan Block.\n- Simpan rancangan aturan secara lokal.\n- Tidak mengubah firewall OS tanpa backend administratif.

## Catatan integrasi
Data pada halaman-halaman ini berbagi namespace localStorage pada origin yang sama. Aturan firewall, NAT, dan pemindaian jaringan hanya menjadi konfigurasi lokal sampai backend yang aman dan berizin disediakan. Jangan memindai host yang bukan milik Anda atau tanpa izin.

## Penggunaan
Buka `./firewall-rule-editor.html` melalui GitHub Pages. Gunakan menu navigasi untuk berpindah antarmodul.
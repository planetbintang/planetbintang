# IP Address Management for Email Server — PlanetBintang

Modul manajemen IP untuk infrastruktur email. Halaman utama: [IP-Address-Management.html](./IP-Address-Management.html).

## Menu
- [IP Addresses](./IP-Address-Management.html#addresses) — registrasi, validasi format IPv4/IPv6, status, PTR, pool, dan blacklist per alamat.
- [IP Pools](./IP-Address-Management.html#pools) — pengelompokan alamat berdasarkan rentang/CIDR, tujuan, dan status.
- [PTR Records](./IP-Address-Management.html#ptr) — pencatatan reverse DNS hostname, TTL, dan status konfigurasi.
- [Blacklist Check](./IP-Address-Management.html#blacklist) — pencatatan hasil pemeriksaan Clean/Listed/Unknown, sumber, dan catatan.
- [Reputation](./IP-Address-Management.html#reputation) — pencatatan skor 0–100 beserta sumber dan tanggal pemeriksaan.
- [Warm-up](./IP-Address-Management.html#warmup) — jadwal volume email harian, aktual, dan status tahap pemanasan.

## Fitur
- Tambah, edit, hapus, cari, dan filter data IP.
- Pencarian blacklist berdasarkan IP, status, sumber pemeriksaan, dan catatan.
- Kelola pool, PTR, blacklist, reputasi, dan jadwal warm-up.
- Sinkronisasi status blacklist ke data alamat IP yang cocok.
- Impor dan ekspor seluruh data dalam format JSON.
- Navigasi antarmenu menggunakan URL relatif `./IP-Address-Management.html#...`.
- Penyimpanan data menggunakan `localStorage` browser pada perangkat yang sedang digunakan.

## Batas integrasi jaringan
Halaman statis GitHub Pages tidak memiliki akses DNS/SMTP server-side dan tidak dapat mengubah PTR record pada penyedia IP. Pemeriksaan DNSBL/reputasi langsung, telemetry uptime, pengiriman warm-up, serta perubahan rDNS harus dihubungkan ke backend/API yang aman. Nilai seed dan uptime pada tampilan adalah contoh, bukan hasil pemantauan nyata.

Jangan menyimpan password, API key, token, atau private key di browser/localStorage.

# PB Protocol — Putih Biru PlanetBintang

**PB berarti Putih Biru PlanetBintang.** PB Protocol adalah standar alamat logis dan routing internal PlanetBintang dengan skema `pb://`. Identitas visual resminya menggunakan latar putih (`#FFFFFF`) dan biru utama (`#0981D1`).

## Tujuan dan prinsip

- Menjadi namespace pusat untuk menemukan layanan PlanetBintang yang terdaftar.
- Menghubungkan dashboard PlanetBintang dengan GitHub dan GitHub Pages tanpa mengubah protokol asli layanan tersebut.
- Memisahkan resolusi alamat internal PB dari navigasi web dan akses protokol perangkat.
- Menggunakan allowlist; tujuan yang tidak terdaftar tidak dianggap sebagai rute tepercaya.
- Tidak menjalankan file atau ekstensi yang tidak dikenal secara otomatis.

## Alamat PB yang aktif

| Alamat | Tujuan |
|---|---|
| `pb://system/` | Root aplikasi PlanetBintang pada origin Pages yang sama |
| `pb://routing/` | PB Routing Control Center |
| `pb://browser/` | Root aplikasi PlanetBintang untuk navigasi browser |
| `pb://extensions/` | Registry dan pengelola handler ekstensi |
| `pb://pages/` | GitHub Pages `.L/` |
| `pb://github/` | Repositori GitHub `planetbintang/.L` |

Sumber kebenaran rute berada di `routing/registry.json`; resolver berada di `routing/router.js`.

## Skema yang tetap terpisah

- `http://` dan `https://`: navigasi web biasa dan rute web allowlist.
- `file:///`: filesystem lokal; tidak dapat dibaca bebas oleh situs Pages.
- `ftp://`: memerlukan klien/server FTP.
- `smb://`: memerlukan klien SMB dan izin jaringan.
- `ws://` dan `wss://`: koneksi WebSocket ke server yang diizinkan.
- Skema lain tetap dipertahankan dan tidak diterjemahkan otomatis menjadi `pb://`.

## Batas implementasi saat ini

PB resolver pada GitHub Pages adalah resolver URI di dalam aplikasi browser. JavaScript situs statis tidak dapat mendaftarkan handler protokol tingkat sistem operasi untuk membuka `pb://` dari aplikasi lain, membuat socket TCP/UDP mentah, mengakses SMB/FTP atau filesystem lokal, maupun menjalankan runtime server.

Agar `pb://` dapat dibuka dari luar situs, diperlukan ekstensi browser atau aplikasi desktop/mobile yang mendaftarkan protocol handler. Routing jaringan sungguhan memerlukan backend/reverse proxy terkelola, autentikasi, kontrol akses, logging, dan daftar tujuan yang diizinkan.

GitHub Pages tetap menjadi hosting frontend statis; GitHub tetap menggunakan HTTPS/API resminya. Jangan menaruh token, kata sandi, atau kredensial di registry publik.
## Pengujian resolver tanpa workflow

Pengujian unit dijalankan langsung dengan Node.js dari direktori root repositori:

```bash
node --test routing/router.test.cjs
```

Pengujian mencakup pencocokan namespace tanpa membedakan kapitalisasi, penolakan namespace yang tidak dikenal, batas direktori internal `.L/`, rute HTTPS allowlist, kredensial URL, serta pemisahan skema non-web. Registry menggunakan kunci kanonis huruf kecil; resolver tetap melakukan pencarian tanpa membedakan kapitalisasi agar URI PB tetap konsisten.

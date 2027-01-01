# Mesin Perintah README PlanetBintang

Mesin ini memindai repositori PlanetBintang yang dapat diakses token, menemukan seluruh file bernama README.md, lalu membaca deklarasi perintah terstruktur.

## Format

Gunakan blok kode berlabel pb-shell pada README:

    info Dokumentasi layanan utama
    check-readme
    count-markdown

## Perintah yang diizinkan

- info [keterangan] — mencatat repositori dan lokasi README.
- check-readme — memeriksa isi README.
- count-markdown — menghitung judul Markdown.

Perintah selain daftar izin ditandai blocked. README biasa, blok Bash, dan kode lain tidak dijalankan sebagai shell.

## Keamanan dan aktivasi

- Eksekusi berlangsung di GitHub Actions runner, bukan perangkat pengguna.
- Tidak memakai eval, exec, atau menjalankan isi README sebagai Bash.
- Tidak mengubah file, push, deploy, atau menghapus data.
- Tambahkan secret Actions PLANETBINTANG_TOKEN di repositori .L dengan izin baca minimum ke repositori target.
- Jalankan workflow README Command Engine secara manual untuk pengujian awal.

## VPS Shell Terpadu (tambahan)
- UI web: `shell/index.html`, `shell/shell.css`, `shell/shell.js`.
- API VPS terbatas: `shell/server.mjs`.
- Penghubung tombol Shell pada dashboard utama: `shell/root-bridge.js`.
- API hanya menjalankan perintah allowlist; tidak menerima shell bebas.
- GitHub Pages hanya menyajikan UI. API harus dipasang manual pada VPS, diikat ke loopback, dan diproksikan melalui HTTPS.
- Konfigurasi token berada di environment VPS, tidak di repositori.
- Dokumentasi pemasangan lengkap tersedia pada bagian server di halaman Shell.

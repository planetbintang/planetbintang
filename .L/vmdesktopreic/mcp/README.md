# Reic MyBrowser MCP

Server MCP baca-saja untuk mengambil judul dan teks dari laman HTTPS publik pada host yang diizinkan. Nama server protokolnya `Reic MyBrowser`; nama itu tidak berarti server ini dapat memakai sesi, cookie, atau login dari konektor bawaan My Browser.

## Kemampuan dan batas

Tool `baca_laman_publik` hanya melakukan GET ke host yang ada dalam `REIC_ALLOWED_TARGET_HOSTS`. Nilai default hanya mengizinkan `planetbintang.github.io`; gunakan `*` secara eksplisit hanya bila ingin membaca semua host HTTPS publik. Tool memeriksa DNS dan menolak alamat privat/lokal, IP literal, port selain 443, membatasi pengalihan dan ukuran respons, lalu mengembalikan judul serta teks biasa. Tool tidak dapat mengeklik, mengisi formulir, mengakses halaman yang memerlukan login, atau mengirim perubahan ke situs.

Mode `stdio` tersedia untuk konektor lokal. Mode HTTP menyediakan satu endpoint Streamable HTTP di `/mcp` dan `/healthz` untuk kesehatan layanan. Server HTTP memerlukan bearer token minimal 32 byte. GitHub Pages hanya menyajikan berkas statis dan tidak dapat menjalankan proses MCP Node ini; folder sumber ini bukan URL MCP. Untuk endpoint publik, jalankan Node server di host backend persisten dengan HTTPS. Jangan mengubah repository private menjadi public untuk menjalankan server ini.

## Menjalankan secara lokal

Dari folder ini:

```bash
npm ci
cp .env.example .env
openssl rand -hex 32
```

Masukkan hasil `openssl rand -hex 32` ke `REIC_MCP_TOKEN` pada `.env`. Pertahankan `REIC_BIND_HOST=127.0.0.1` untuk pengujian lokal. Sesuaikan `REIC_ALLOWED_TARGET_HOSTS` hanya dengan hostname publik yang memang dipercaya.

Jalankan HTTP mode:

```bash
npm start
```

Endpoint lokal: `http://127.0.0.1:8787/mcp`. Health check: `http://127.0.0.1:8787/healthz`.

Jalankan mode stdio:

```bash
npm run stdio
```

Mode stdio tidak memakai bearer token karena proses diluncurkan langsung oleh MCP host; allowlist target tetap berlaku.

## Hosting jarak jauh

Untuk server yang dapat dijangkau dari Manus, gunakan host Node yang persisten dan TLS. Atur `REIC_BIND_HOST=0.0.0.0`, `PORT` dari platform, `REIC_MCP_TOKEN`, `REIC_SERVER_HOSTS`, `REIC_ALLOWED_ORIGINS`, serta `REIC_ALLOWED_TARGET_HOSTS`. Isi hostname berdasarkan domain hosting dan origin client yang benar-benar dipakai; jangan menebak allowlist. Jangan membuka endpoint HTTP tanpa token dan jangan meng-commit `.env`.

Setelah server di-host, URL MCP adalah `https://<hostname-hosting>/mcp`—bukan path folder repository. Untuk konektor remote, gunakan header `Authorization: Bearer <token>` melalui form konfigurasi aman. URL GitHub Pages yang sebelumnya diberikan tidak menjalankan MCP karena Pages tidak menjalankan Node backend.

## Validasi

```bash
npm run check
```

SDK yang dipakai adalah SDK TypeScript resmi MCP v2 dengan Streamable HTTP. Detail transport mengikuti spesifikasi MCP 2026-07-28.

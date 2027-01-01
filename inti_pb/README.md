# PB Core — Pusat Kendali PlanetBintang

PB Core adalah dashboard pusat untuk katalog aplikasi, namespace PB Protocol, dan daftar integrasi PlanetBintang. Identitas PB berarti **Putih Biru PlanetBintang** dengan warna utama `#0981D1` dan latar `#FFFFFF`.

## Struktur
- `index.html`: dashboard PB Core.
- `core.js`: pemuat registry, pencarian katalog, dan resolver PB tingkat aplikasi.
- `registry.json`: katalog aplikasi, namespace, integrasi, dan peta status penyimpanan.
- `../routing/`: resolver PB Protocol dan registry rute/ekstensi.

## Alamat
- `pb://core/` — pusat kendali.
- `pb://system/` — root aplikasi.
- `pb://routing/` — pusat routing.
- `pb://browser/` — portal aplikasi.
- `pb://extensions/` — registry ekstensi.
- `pb://github/` — repositori GitHub.
- `pb://pages/` — GitHub Pages.

## Integrasi saat ini
Dashboard mengelola katalog dan tautan ke GitHub serta Pages. Halaman GitHub Pages bersifat statis. Ia tidak menyediakan database server, otentikasi aman, isolasi tenant, penyimpanan bersama, atau eksekusi backend. Status komponen tersebut secara eksplisit ditandai **Backend required** sampai endpoint backend benar-benar dipasang dan diuji.

## Kontrak backend berikutnya
Sediakan API HTTPS terautentikasi untuk:
1. `GET /api/v1/config` — konfigurasi sistem yang boleh dibaca.
2. `GET/PUT /api/v1/members/{memberId}/config` — konfigurasi member dengan otorisasi server.
3. `GET /api/v1/registry` — registry aplikasi dan layanan.
4. Validasi identitas, RBAC, tenant scope, audit log, rate limit, dan secret management di server.
5. Database dengan tenant key dan kebijakan akses di sisi server.

Jangan menyimpan token GitHub atau rahasia autentikasi di JavaScript publik, JSON registry, atau GitHub Pages.

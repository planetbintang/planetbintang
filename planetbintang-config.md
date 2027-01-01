# PlanetBintang Internal Configuration

## Arsitektur yang digunakan

Configuration Center menggunakan backend akun AIREBER yang sudah ada, bukan membuat autentikasi baru:
- `aireber_users` dan `aireber_sessions`: identitas member, role, dan sesi.
- `aireber_audit`: jejak aktivitas.
- `pb_system_configs`: konfigurasi global PlanetBintang.
- `pb_member_configs`: konfigurasi privat per akun AIREBER.
- `pb_service_registry`: katalog layanan dan aplikasi yang ditemukan.
- `pb_config_versions`: snapshot versi dan riwayat pemulihan.

## API

Semua endpoint menggunakan `/api/account` dan bearer token sesi AIREBER:
- GET `?action=platform-config&scope=system|member`
- GET `?action=config-history&scope=system|member`
- GET `?action=system-registry` (administrator)
- POST `save-platform-config`
- POST `restore-platform-config`
- POST `sync-system-registry` (administrator)

Member scope selalu mengambil `user_id` dari sesi server. Browser tidak dapat mengirim atau memilih ID tenant untuk membaca data member lain. Perubahan scope system dan registry memerlukan role `admin`. Setiap simpan/pemulihan menghasilkan snapshot versi dan audit event. API menolak field konfigurasi yang tampak berisi password, secret, token, private key, API key, atau credential.

## Integrasi aplikasi

- `planetbintang-config.js`: client bersama, login AIREBER, cache lokal, load/save, registry sync, riwayat dan restore.
- `planetbintang-config-bridge.js`: menerapkan tema/bahasa/feature flags ke elemen root dan memicu event `planetbintang:configuration-ready`.
- `aireber/scripts/integrate-planetbintang-config.mjs`: menambahkan kedua script ke entry page aplikasi, termasuk path relatif dan salinan asset AIREBER.
- `aireber/scripts/sync-planetbintang-registry.mjs`: memindai menu HTML root dan direktori aplikasi tingkat atas.
- `aireber/system/registry.json`: manifest hasil pemindaian.
- `.github/workflows/planetbintang-system-registry.yml`: menjalankan integrasi dan pemindaian saat push ke branch `io`, manual, dan terjadwal.

Jalankan manual dari root repositori:
```bash
node aireber/scripts/integrate-planetbintang-config.mjs
node aireber/scripts/sync-planetbintang-registry.mjs
```

Aplikasi dapat membaca konfigurasi melalui `window.PBConfig` dan mendengarkan event `planetbintang:system-config-applied` atau `planetbintang:configuration-ready`. Feature flags tersedia pada `document.documentElement.dataset` dengan awalan `pbFeature`.

## Aktivasi deployment

1. Deploy aplikasi AIREBER yang menjalankan server route TanStack dan database PostgreSQL Netlify.
2. Terapkan migrasi berurutan:
   - `aireber/netlify/database/migrations/20261215162000_planetbintang_configuration_center/migration.sql`
   - `aireber/netlify/database/migrations/20261215170000_planetbintang_configuration/migration.sql`
3. Set environment `REIC_ALLOWED_ORIGINS=https://planetbintang.github.io` (tambahkan origin resmi lain bila perlu). Pastikan koneksi Netlify PostgreSQL aktif.
4. Tetapkan role admin melalui `AIREBER_ADMIN_EMAILS` sebelum akun administrator didaftarkan. Akun lama tidak otomatis dinaikkan rolenya.
5. Buka Configuration Center, masukkan origin HTTPS backend AIREBER (tanpa `/api/account`), lalu login menggunakan akun yang sudah terdaftar.
6. Login admin dan jalankan sinkronisasi registri. Periksa workflow registry untuk hasil pemindaian.

GitHub Pages hanya menyajikan file statis. Ia tidak menjalankan API server atau database. Karena itu konfigurasi lintas perangkat baru aktif setelah backend AIREBER dan migrasi database benar-benar diterapkan.

## Keamanan dan batasan

- Jangan memasukkan password, token, API key, private key, data pembayaran, atau secret ke konfigurasi.
- Bearer token sesi disimpan pada browser mengikuti pola login AIREBER yang sudah ada; lindungi halaman dengan HTTPS dan kebijakan CSP/XSS yang ketat.
- Hak akses harus tetap diperiksa di server; menyembunyikan menu atau feature flag pada browser bukan kontrol keamanan.
- Perubahan konfigurasi menyimpan versi baru; restore membuat versi baru dari snapshot yang dipilih, bukan menghapus riwayat lama.
- Registry otomatis mendata entry page dan aplikasi yang dikenali scanner; ia bukan inventaris seluruh file data mentah.

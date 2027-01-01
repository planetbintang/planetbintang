# Multi-tenancy Settings

Modul antarmuka pengelolaan multi-tenant untuk PlanetBintang.

## Lokasi
- `.L/multi-tenancy-settings.html` — aplikasi mandiri (HTML, CSS, JavaScript).
- `.L/multi-tenancy-settings.md` — dokumentasi ini.

## Menu
1. **Tenants** — daftar, pencarian, tambah/edit, aktivasi/suspensi, hapus tenant, ekspor CSV.
2. **Isolation** — strategi database (Shared, Separate Schema, Separate DB), file storage, cache/session/queue/log isolation.
3. **Branding** — nama brand, warna utama, logo/favicon URL, custom CSS class, custom domain, preview.
4. **Resources** — ringkasan penggunaan pengguna dan storage serta konfigurasi alokasi resource.
5. **Quotas** — batas maksimum pengguna, storage, dan API calls per hari; reset kuota.
6. **Domains** — tambah domain, kaitkan dengan tenant, simulasi verifikasi DNS, hapus domain.
7. **Users** — undang pengguna, pilih role (Owner, Admin, Manager, Member, Viewer), tenant, hapus pengguna.
8. **Billing** — ubah paket Starter/Pro/Enterprise, siklus bulanan/tahunan, buat draft invoice.
9. **Migration** — buat rencana migrasi database, file storage, atau seluruh tenant.
10. **Templates** — simpan template plan dan kuota, terapkan, hapus.
11. **Analytics** — ringkasan tenant, pengguna, storage dan ekspor CSV.
12. **Support** — buat tiket bantuan dengan prioritas dan status.

## Menjalankan
Buka `multi-tenancy-settings.html` di browser modern. Tidak memerlukan bundler atau dependensi eksternal. Navigasi relatif dalam folder `.L` dapat menggunakan `./multi-tenancy-settings.html`.

## Penyimpanan dan integrasi
- Data demo disimpan pada `localStorage` browser dengan key `pb-multitenancy`.
- Tenant, konfigurasi, domain, user, invoice, migration plan, template, dan tiket tetap tersedia setelah reload pada browser/perangkat yang sama.
- Export tenant menghasilkan file CSV.
- Semua aksi yang mengubah data memicu penyimpanan lokal.

## Batasan penting
Ini adalah frontend fungsional/demo. Penyimpanan lokal bukan database multi-tenant bersama. Operasi nyata seperti provisioning database/schema, isolasi cache/session, validasi DNS, pengiriman undangan, pembayaran, migrasi infrastruktur, dan sinkronisasi analytics memerlukan backend/API, autentikasi, otorisasi berbasis tenant, serta audit log. Verifikasi domain dan migrasi pada modul ini hanya mencatat status simulasi; jangan gunakan sebagai bukti operasi infrastruktur telah dijalankan.

## Keamanan produksi
Backend wajib memvalidasi tenant dari identitas sesi, menerapkan tenant scoping pada setiap query, memisahkan kredensial dan file privat, membatasi role/permission, mencatat audit log, dan tidak mempercayai tenant ID dari browser.
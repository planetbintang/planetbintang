# Access Control and Identity Management Interface

Dashboard IAM mandiri, terdiri dari HTML, CSS, dan JavaScript dalam satu file.

## Menu dan fungsi
- **Users** — cari/filter, lihat profil, tambah/edit pengguna, role, status, MFA, ekspor CSV.
- **Groups** — buat/edit grup, deskripsi, jumlah anggota.
- **Roles** — buat/edit/hapus role dan jumlah pengguna.
- **Permissions** — matriks Read, Write, Edit, Delete, Approve per resource.
- **Policies** — kelola kebijakan Authentication, Access, Device, Password, cakupan, dan status.
- **MFA** — metode Authenticator/TOTP, SMS, Security Key, Email OTP, enrollment demo.
- **Sessions** — daftar sesi, pencarian, cabut satu atau semua sesi.
- **Audit** — riwayat aktivitas dan ekspor CSV.
- **Reports** — laporan direktori, MFA, sesi, dan audit.
- **Settings** — preferensi keamanan, timeout sesi, panjang password, backup JSON, reset data demo.

## Penyimpanan dan integrasi
- Data disimpan lokal memakai `localStorage` (prefix `iam-`) pada browser/perangkat yang sama.
- Semua navigasi, form, filter, tabel, aksi, dan ekspor berjalan tanpa framework eksternal.
- Tautan relatif dari halaman lain di folder ini: `./Access%20Control.html`.

## Batasan
GitHub Pages adalah hosting statis. Fitur ini adalah demo frontend; tidak menyediakan autentikasi server, database bersama, SMS/email nyata, enforcement kebijakan, atau pencabutan token di server. Jangan gunakan data rahasia/produksi. Integrasikan API backend dengan autentikasi, otorisasi server-side, dan audit aman untuk penggunaan produksi.

## Deployment
Repository `planetbintang/airefer`, branch `io`, folder `.L/`. Workflow Pages diarahkan agar publish dari branch `io` dengan artifact isi folder `.L`.

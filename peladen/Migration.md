# Migration — Virtual Machine Management Console

## Tujuan
Kelola sumber dan tujuan migrasi, pemeriksaan kompatibilitas, progres transfer, cutover, dan riwayat.

## Menu dan fitur
- Ringkasan status dan inventaris objek.
- Panel pengelolaan dengan status Ready, Review, dan Configured.
- Tombol **Manage/Open** untuk membuka area pengelolaan fitur.
- Tabel objek untuk meninjau status dan tindakan.

## Integrasi antarmenu
Navigasi menggunakan tautan relatif `./NamaMenu.html` agar semua halaman dapat berjalan di GitHub Pages pada subpath `/.L/`. Menu utama konsol: VMs, Templates, Snapshots, Networks, Storage, Clusters, Monitoring, Backups, Migration, Analytics, dan Settings.

## Penyimpanan dan operasi
Konfigurasi dan data contoh disimpan pada `localStorage` browser dengan kunci `pb_vm_console_v1`. Tombol simpan, perubahan status VM, dan snapshot memperbarui data lokal yang sama sehingga dapat dibaca oleh halaman konsol lain pada origin yang sama.

## Batas integrasi backend
Tampilan ini menyediakan antarmuka operasional sisi browser. Start/Pause, snapshot, alokasi resource, jaringan, backup, migrasi, dan monitoring belum menjalankan hypervisor sungguhan. Operasi produksi memerlukan backend yang aman (misalnya API hypervisor), autentikasi, otorisasi, audit server, dan validasi parameter di sisi server. Jangan menaruh kredensial API pada JavaScript publik.

## File
- `Migration.html` — HTML lengkap dengan CSS dan JavaScript tertanam.
- `Migration.md` — dokumentasi fitur dan integrasi.

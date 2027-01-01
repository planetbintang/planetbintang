# Virtual Machines

Kelola mesin virtual, status daya, resource, dan konsol.

## Menu

- [VMs](./VMs.html) — Kelola mesin virtual, status daya, resource, dan konsol.
- [Templates](./Templates.html) — Buat dan gunakan template konfigurasi mesin virtual.
- [Snapshots](./Snapshots.html) — Buat, pulihkan, dan hapus titik pemulihan VM.
- [Networks](./Networks.html) — Kelola jaringan bridged, host-only, NAT, dan adapter.
- [Storage](./Storage.html) — Kelola datastore, volume, kapasitas, dan disk virtual.
- [Clusters](./Clusters.html) — Kelola host cluster, kapasitas, dan penempatan VM.
- [Monitoring](./Monitoring.html) — Pantau penggunaan CPU, RAM, disk, dan jaringan.
- [Backups](./Backups.html) — Jadwalkan backup dan kelola arsip pemulihan.
- [Migration](./Migration.html) — Rencanakan perpindahan VM antar-host.
- [Analytics](./Analytics.html) — Analisis kapasitas dan tren performa virtualisasi.
- [Settings](./Settings.html) — Konfigurasi konsol dan preferensi lingkungan.

## Fitur

Membuat VM, mengubah status daya, mengambil snapshot, membuka console simulasi, dan melihat konfigurasi CPU/RAM/disk.

## Penyimpanan dan integrasi

Seluruh halaman menggunakan key `planetbintang_vm_console_v1` pada `localStorage`, sehingga data dibagikan antar-menu pada browser dan origin GitHub Pages yang sama. Navigasi memakai tautan relatif `./NamaMenu.html`.

> **Batasan:** ini adalah frontend demo yang berfungsi secara lokal. Tidak ada hypervisor, host, storage, jaringan, backup, atau migrasi sungguhan yang dikendalikan. Integrasi produksi memerlukan backend/API hypervisor, autentikasi, otorisasi server, dan koneksi infrastruktur yang aman.

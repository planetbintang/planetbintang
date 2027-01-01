# Task Manager — Process Settings

## Lokasi
- Antarmuka: `TaskManager.html` (HTML, CSS, dan JavaScript dalam satu file).
- Dokumentasi: `TaskManager.md`.
- Jalur akses relatif: `./TaskManager.html`.
- Target repository: `planetbintang/.L`, branch `io`.

## Menu
Running Processes, CPU Usage, Memory Usage, Background Processes, System Processes, User Processes, Force Stop Process, End Task, Process Priority, Process Details, Process Tree, Process Performance, Process Affinity, Process History, Startup Impact, Services Manager, Driver Processes, App Processes, System Monitor, Resource Usage, dan Process Optimization.

## Interaksi
- Navigasi panel dan dropdown prioritas/affinity.
- Pencarian dan filter proses.
- Pemilihan proses, inspector detail, tree, daftar CPU/RAM, dan event history.
- Simulasi End Task / Force Stop dengan perlindungan proses sistem.
- Pengaturan prioritas dan affinity demo, toggle layanan demo, refresh, optimasi aman, dan ekspor JSON.
- Preferensi serta riwayat demo disimpan pada localStorage dengan kunci `pb-task-manager-v1`.

## Batasan keamanan
GitHub Pages berjalan di browser dan tidak memiliki hak untuk membaca atau menghentikan proses Windows/Linux/macOS, mengubah prioritas OS, mengatur CPU affinity, memulai/mematikan service, atau mengelola driver perangkat. Semua data proses pada halaman ini merupakan data demonstrasi lokal. Tidak ada perintah sistem operasi yang dijalankan.

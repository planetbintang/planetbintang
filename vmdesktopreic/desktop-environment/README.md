# Desktop Environment — Aplikasi 071

Aplikasi lingkungan desktop terintegrasi untuk VMDESKTOPREIC.

## Integrasi
- Memakai desktop shell yang sudah ada.
- Membaca status kernel dan proses melalui REICKernel serta REICProcessManager.
- Memeriksa penyimpanan melalui REICDB (IndexedDB).
- Menyimpan snapshot sesi pada object store `settings`.
- Menyediakan panel status desktop yang responsif.

## Ekstensi yang digunakan
HTML, CSS, JavaScript, JSON, Markdown, dan SVG. Ekstensi dipilih berdasarkan fungsi; tidak dibuat file kosong atau salinan hanya untuk mengejar jumlah.

## Batas runtime
Berjalan di browser melalui GitHub Pages. Pengelolaan proses adalah proses aplikasi browser, bukan proses OS host atau akses kernel perangkat.

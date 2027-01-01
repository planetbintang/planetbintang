# √PB AI SYSTEM

## Tujuan
Ruang kerja kecerdasan buatan PlanetBintang PutihBiru untuk percakapan, pemetaan kemampuan plugin, perencanaan pembangunan, penyimpanan, dan audit.

## Berkas inti
- `index.html`: antarmuka utama.
- `tampilan.css`: gaya putih biru dan tata letak responsif.
- `pengendali.js`: pengelola percakapan, perencanaan lokal, pemetaan, dan pemeriksaan adaptor.
- `peta_fungsi.json`: inventaris penyedia, kategori, kemampuan, dan status integrasi.

## Jalankan
Buka `index.html` melalui situs yang menyajikan berkas statis. Semua label dan dokumentasi antarmuka menggunakan Bahasa Indonesia.

## Status runtime
Antarmuka dapat memetakan dan merencanakan tugas secara lokal. Eksekusi plugin eksternal belum aktif sampai adaptor peladen disediakan. Alat GitHub, Files, Browser, dan pembangun aplikasi yang tersedia di ChatGPT tidak otomatis menjadi API untuk halaman web.

Jika adaptor peladen tersedia, simpan alamat dasarnya pada penyimpanan lokal dengan kunci `pb_ai_endpoint`. Adaptor perlu menyediakan:
- `GET /api/status`: status peladen dan konektor yang benar-benar terhubung.
- `POST /api/percakapan`: menerima `{"pesan":"..." }` dan mengembalikan `{"jawaban":"..." }`.
- Registri kemampuan yang menyampaikan nama fungsi, deskripsi, skema masukan dan keluaran, izin, penyedia, serta status koneksi.

Jangan menyimpan kunci API, token, atau rahasia di berkas statis atau penyimpanan peramban. Rahasia harus dikelola di sisi server. Setiap tindakan tulis, publikasi, pengiriman, dan penghapusan memerlukan pemeriksaan izin dan persetujuan yang sesuai.

## Batas penerapan
Repositori ini menggunakan cabang `io`. Tidak ada alur GitHub Actions yang dibuat. GitHub Pages hanya menyajikan berkas statis dan tidak menjalankan kode sisi server; runtime penuh memerlukan peladen terpisah.
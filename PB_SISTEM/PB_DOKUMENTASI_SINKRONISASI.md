# |√| SISTEM INTI SINKRONISASI PB

## Rancangan integrasi
Seluruh halaman folder PB memuat PB_PUSAT_SISTEM.js dan PB_PUSAT_SISTEM.css sebagai penghubung bersama.
Penghubung pusat memuat PB_SISTEM_INTI_SINKRONISASI.js dan gaya panelnya dari direktori repositori.
Halaman utama memuat sistem inti secara langsung sebelum mesin indeks.

## Sinkronisasi lokal
Data indeks memakai kunci PB_PUSAT_DATA_V1.
Sistem inti menormalkan ID catatan, menggabungkan data tanpa menggandakan ID, dan mempertahankan 4.000 catatan terbaru.
Perubahan dikirim antar-tab melalui BroadcastChannel dan peristiwa penyimpanan peramban.
Cadangan dapat diekspor dan diimpor dalam format JSON.

## Sinkronisasi server
Untuk lintas perangkat, pengguna harus menyediakan endpoint HTTPS yang dikelola sendiri.
Endpoint harus mengizinkan CORS dan menyediakan GET untuk membaca serta POST JSON untuk menyimpan.
Format kirim berisi aplikasi, skema, waktu pembaruan, dan daftar events.
Tidak ada token rahasia atau kredensial GitHub yang ditanam pada kode sisi klien.
Tanpa endpoint, sinkronisasi hanya berlaku pada origin dan penyimpanan peramban yang sama.

## Keamanan dan batas
Jangan masukkan kata sandi, token rahasia, atau data pribadi sensitif ke catatan aktivitas.
Endpoint harus menggunakan HTTPS dan kebijakan akses yang sesuai.
GitHub Pages adalah hosting statis; kode peramban tidak dapat menulis langsung ke repositori tanpa layanan autentikasi/backend.
Sistem ini tidak menjalankan sinkronisasi latar belakang saat halaman tertutup.

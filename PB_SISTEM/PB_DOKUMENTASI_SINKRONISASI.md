# |√| SISTEM INTI SINKRONISASI PB

## Rancangan integrasi
Seluruh halaman folder PB memuat PB_PUSAT_SISTEM.js dan PB_PUSAT_SISTEM.css sebagai penghubung bersama.
Penghubung pusat memuat PB_SISTEM_INTI_SINKRONISASI.js dan gaya panelnya dari direktori repositori.
Halaman utama index.html dan PB_LANDING_PERUSAHAAN.html memuat sistem inti secara langsung sebelum mesin indeks.
Sebanyak 2.877 halaman folder PB terhubung melalui pengendali pusat bersama, tanpa menyalin kode inti berulang kali.
Sebanyak 2.877 lembar gaya folder mewarisi gaya sinkronisasi melalui lembar gaya pusat.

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

## Integrasi semua halaman
Semua halaman turunan menggunakan lembar gaya dan pengendali pusat yang sama.
Pengendali pusat memuat inti sinkronisasi sebelum mesin indeks.
Halaman utama memuat inti sinkronisasi secara langsung.
Dengan satu sumber inti, pembaruan sinkronisasi berlaku untuk seluruh halaman yang memuat pengendali pusat.
Berkas katalog, modul, dan dokumentasi tidak diduplikasi atau dihapus oleh proses integrasi.

## Peristiwa data
Setiap perubahan kunci data indeks diteruskan ke kanal antar-tab.
Perubahan dari tab lain digabung berdasarkan ID catatan.
Peristiwa PB_DATA_BERUBAH memberi tahu panel indeks untuk memperbarui tampilan.
Riwayat dibatasi agar penyimpanan peramban tidak terus membesar.

## Operasi aman
Ekspor cadangan membuat berkas JSON lokal.
Impor cadangan menggabungkan catatan berdasarkan ID.
Endpoint tidak disimpan di kode sumber dan dapat dikonfigurasi oleh pemilik sistem.
Kegagalan endpoint tidak menghapus data lokal.
Sistem tidak melakukan penghapusan otomatis terhadap berkas repositori.

## Pemeriksaan
Periksa jumlah catatan sebelum dan sesudah impor.
Uji antar-tab pada origin GitHub Pages yang sama.
Uji endpoint HTTPS hanya setelah kontrak GET dan POST tersedia.
Gunakan cadangan JSON sebelum menguji sinkronisasi jarak jauh.

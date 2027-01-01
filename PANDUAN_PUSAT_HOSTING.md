# PB INTI √ · PUSAT HOSTING

Menu utama: Ringkasan, Repositori GitHub, Penerbitan Pages, Domain dan alamat, Penyimpanan, Keamanan dan akses, Panduan sistem.

Integrasi Pages memakai token sesi yang disediakan modul Pusat Repositori. Tombol aktivasi dan domain meminta konfirmasi sebelum memanggil GitHub REST API. Hak akses token harus mencakup Pages pada repositori tujuan.

Katalog penyimpanan mencatat target WebDAV, S3 kompatibel, GitHub, perangkat lokal, dan layanan lain. Katalog belum menghubungkan layanan; konektor nyata memerlukan adaptor, kredensial aman, dan/atau backend.

Kapasitas tanpa batas tidak dapat dijanjikan. GitHub Pages dan penyedia penyimpanan menerapkan batas ukuran, bandwidth, dan kebijakan. PB INTI √ mengelola beberapa target, tetapi kuota penyedia tetap berlaku.

Keamanan: jangan menaruh token dalam kode sumber; gunakan Fine grained PAT dengan izin minimum; untuk penggunaan multi-pengguna, rahasia dan operasi tulis harus dipindahkan ke backend aman. Tidak menggunakan GitHub Actions, Workflow, atau Copilot.

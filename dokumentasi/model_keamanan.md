# Model Keamanan PB Panel

1. TLS wajib pada produksi.
2. Rahasia hanya pada variabel lingkungan atau pengelola rahasia.
3. Gunakan Argon2id atau bcrypt untuk kata sandi.
4. Terapkan MFA administrator dan pembatasan percobaan masuk.
5. Terapkan token CSRF pada seluruh perubahan data.
6. Gunakan kueri PDO berparameter dan validasi masukan.
7. Batasi akses berkas pada akar akun dan cegah symlink keluar.
8. Jalankan pekerja layanan dengan hak minimum.
9. Catat perubahan administrator dalam audit.
10. Enkripsi cadangan dan uji pemulihan berkala.
11. Pisahkan jaringan panel, layanan, dan penyimpanan.
12. Jangan mengekspos direktori konfigurasi, kode, dan basis data melalui web.

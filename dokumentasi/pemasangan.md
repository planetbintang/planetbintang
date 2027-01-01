# Pemasangan PB Panel Kontrol

Gunakan PHP 8.2+, Composer, MariaDB atau MySQL, dan Apache atau Nginx. Pasang dependensi dengan `composer install`. Salin `.env.example` menjadi `.env`, isi kredensial basis data, lalu terapkan `database/skema.sql`. Arahkan document root ke direktori `public/`. Lindungi berkas konfigurasi dan direktori internal dari akses web. Pastikan TLS aktif dan buat akun pemilik melalui proses administrasi aman; jangan gunakan kata sandi bawaan.

GitHub Pages hanya menyajikan berkas statis dan tidak dapat menjalankan PHP. Repositori ini membutuhkan hosting PHP untuk menjalankan panel.

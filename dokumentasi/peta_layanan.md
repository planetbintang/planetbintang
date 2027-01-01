# Peta Layanan PB Panel Kontrol

## Administrasi WHM
Pengelolaan pemilik, administrator, reseller, pelanggan, paket hosting, akun hosting, alokasi kuota, status akun, peladen, dan catatan audit.

## Pengelolaan cPanel
Domain, subdomain, zona DNS, akun surel, basis data, akun FTP, berkas, sertifikat TLS, cadangan, dan pengaturan akun.

## PB Core
Autentikasi sesi, pengarah rute, PDO, token CSRF, pemeriksaan peran, API JSON, antrean pekerjaan, dan pencatatan audit.

## Integrasi infrastruktur yang masih diperlukan
Adaptor DNS PowerDNS Authoritative tersedia namun menunggu konfigurasi dan validasi peladen. Provisioning MySQL/MariaDB pelanggan dan kotak surat Maildir memiliki adaptor antrean. Peta SQL Postfix dan autentikasi Dovecot telah disediakan; daemon SMTP/IMAP, BIND, Nginx/Apache, SFTP, penyimpanan cadangan, ACME untuk sertifikat, serta pemantauan masih memerlukan integrasi peladen. Setiap adaptor wajib memakai akun sistem terbatas, validasi argumen, batas waktu, dan audit. Jangan menjalankan perintah sistem dari parameter HTTP.


## Transfer berkas pelanggan

FTPS memakai akun virtual dari tabel `akun_ftp` dan `akses_ftp`. Provisioning direktori dijalankan melalui antrean. ProFTPD menggunakan koneksi basis data baca-saja dan TLS wajib. Pengaturan kuota dan daftar izin IP telah memiliki tabel pendukung, tetapi perlu penegakan daemon. SFTP OpenSSH memerlukan helper sistem terbatas dan konfigurasi chroot terpisah; belum dinyatakan aktif.

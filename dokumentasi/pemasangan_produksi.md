# Pemasangan Produksi PB Panel Kontrol

1. Siapkan Linux server yang didukung, PHP 8.2 FPM, ekstensi PDO MySQL, Composer, dan MariaDB.
2. Arahkan document root virtual host hanya ke direktori public.
3. Salin .env.example ke .env dan isi rahasia acak serta kredensial basis data.
4. Jalankan composer install --no-dev --classmap-authoritative.
5. Terapkan database/skema_lengkap.sql pada basis data khusus panel.
6. Buat pemilik pertama melalui php aplikasi/Konsol/buat_pemilik.php.
7. Aktifkan TLS, firewall, pembatasan akses administratif, pencadangan terenkripsi, dan pemantauan.
8. Jalankan pekerja antrean dengan akun sistem terpisah dan hak minimum.
9. Hubungkan adaptor infrastruktur satu per satu setelah pengujian pada lingkungan terisolasi.

Jangan membuka akses produksi sebelum pengujian autentikasi, CSRF, otorisasi, pemulihan, dan pembatasan akses berkas lulus. GitHub Pages tidak menjalankan PHP.

## Skema tambahan panel

Setelah menerapkan `database/skema_lengkap.sql`, terapkan `database/ekstensi_panel.sql` untuk tabel peladen, sesi, pembatasan masuk, kunci API, dan metrik penggunaan. Simpan `FILE_STORAGE_ROOT` di luar direktori publik dan pastikan pengguna PHP memiliki hak akses terbatas pada lokasi tersebut. Jangan menempatkan berkas pengguna di dalam `public/`.

Manajer berkas saat ini mendukung daftar folder, pembuatan folder, unggah maksimal 20 MB, unduh, dan penghapusan item kosong. Pengubahan nama, arsip, ekstraksi, editor kode, dan kuota disk masih memerlukan pengembangan lanjutan.

## Migrasi status provisioning akun

Setelah `database/skema_lengkap.sql` dan `database/ekstensi_panel.sql`, jalankan `database/penyesuaian_status_provisioning.sql` satu kali. Migrasi ini menambahkan kolom `status_provisioning` pada akun hosting sehingga status akun di panel tidak disamakan dengan keberhasilan provisioning pada peladen. Jangan menjalankan migrasi satu kali ini berulang kali.


## Menyambungkan PowerDNS Authoritative

1. Pasang PowerDNS Authoritative pada peladen DNS dan siapkan backend zona yang didukung.
2. Aktifkan API dan webserver PowerDNS. Ikat webserver pada `127.0.0.1:8081`, batasi `webserver-allow-from` ke loopback, dan tetapkan `api-key` acak.
3. Aktifkan `webserver-password` untuk lapisan autentikasi tambahan.
4. Buat proksi HTTPS lokal pada `127.0.0.1:8443` yang meneruskan permintaan ke `http://127.0.0.1:8081`. Sertifikat wajib memiliki SAN nama host internal yang digunakan panel dan rantai CA harus dipercaya PHP.
5. Isi variabel `POWERDNS_API_URL`, `POWERDNS_API_KEY`, `POWERDNS_WEB_PASSWORD`, `POWERDNS_SERVER_ID`, dan `POWERDNS_NAMESERVERS` pada berkas `.env`. Contoh nilainya ada di `.env.example`.
6. Jalankan `php aplikasi/Konsol/periksa_powerdns.php`. Lanjutkan hanya jika koneksi HTTPS, sertifikat, dan autentikasi API berhasil.
7. Jalankan pekerja antrean `php aplikasi/Konsol/pekerja_antrean.php` melalui cron atau pengelola layanan sistem. Pekerja menggunakan kunci MySQL untuk mencegah proses pekerja panel ganda.
8. Buat satu domain uji dan satu record A pada zona staging. Pastikan pekerjaan berstatus selesai dan verifikasi jawaban DNS dari nameserver otoritatif.
9. Uji perubahan nama record, perubahan jenis record, penghapusan satu record dari RRset berisi beberapa nilai, serta sinkronisasi ulang.
10. Aktifkan DNSSEC hanya pada zona uji. Ambil DNSKEY/DS dari hasil antrean, pasang DS yang benar di registrar, dan verifikasi rantai kepercayaan dengan resolver DNSSEC.
11. Sebelum menonaktifkan DNSSEC, ikuti prosedur penghapusan DS pada registrar dan tunggu propagasi agar tidak memutus validasi.

API PowerDNS bawaan menggunakan HTTP pada webserver internal; adaptor panel hanya menerima HTTPS. Jangan mengubah URL menjadi HTTP untuk mengatasi masalah sertifikat. Perbaiki proksi TLS, SAN, rantai sertifikat, atau kepercayaan CA.

Pekerjaan DNS yang sebelumnya berstatus `memerlukan_adaptor` akan dikembalikan ke antrean oleh pekerja setelah konfigurasi adaptor tersedia. Pekerjaan berstatus `gagal` tidak diulang otomatis; operator harus memeriksa log, memastikan kondisi zona, lalu membuat pekerjaan koreksi melalui panel.


## Provisioning MySQL/MariaDB pelanggan

1. Terapkan `database/provisioning_basis_data.sql` setelah `database/skema_lengkap.sql` dan `database/ekstensi_panel.sql`.
2. Buat akun layanan MySQL khusus untuk pekerja panel. Berikan hak minimum yang diperlukan untuk `CREATE DATABASE`, `CREATE USER`, `ALTER USER`, dan `GRANT`; jangan gunakan akun root aplikasi web.
3. Batasi koneksi akun provisioning melalui firewall agar hanya berasal dari peladen panel atau pekerja yang ditetapkan.
4. Isi `MYSQL_PROVISION_HOST`, `MYSQL_PROVISION_PORT`, `MYSQL_PROVISION_USER`, `MYSQL_PROVISION_PASS`, dan `MYSQL_DATABASE_PREFIX` pada `.env`.
5. Buat kunci enkripsi 32 bita acak dan simpan bentuk base64-nya pada `PANEL_ENCRYPTION_KEY`. Contoh pembangkitan melalui PHP CLI: `php -r "echo base64_encode(random_bytes(32)), PHP_EOL;"`. Jangan mengubah kunci setelah kredensial terenkripsi tersimpan kecuali seluruh kredensial dimigrasikan ulang.
6. Pembuatan basis data pelanggan akan memasukkan pekerjaan `provisi_basis_data` ke antrean. Pekerja akan membuat basis data, pengguna unik, dan hak akses yang dibatasi pada satu basis data.
7. Kredensial pelanggan disimpan terenkripsi dan hanya dikembalikan pada daftar sumber daya milik pelanggan yang masuk. Jangan menyalin nilai rahasia ke log atau tiket dukungan.
8. Hak `GRANT` pada adaptor dibatasi ke basis data yang dibuat. Penghapusan basis data dan rotasi kredensial belum disediakan pada tahap ini; jangan menghapus basis data panel sebagai pengganti prosedur penghapusan peladen.

Konfigurasi dan kode provisioning telah ditulis, tetapi layanan belum boleh dianggap aktif sebelum akun provisioning, hak SQL, jaringan, driver `pdo_mysql`, ekstensi `sodium`, dan migrasi basis data disiapkan pada lingkungan produksi.


## Provisioning kotak surat Postfix/Dovecot

1. Terapkan `database/provisioning_surel.sql` setelah skema lengkap inti. Migrasi membuat tabel hash autentikasi dan lokasi Maildir tanpa menyimpan kata sandi asli.
2. Buat direktori penyimpanan di luar document root, misalnya `/srv/surel`. Pastikan direktori sudah ada dan pekerja PHP memiliki hak tulis yang dibatasi pada akar tersebut.
3. Atur `MAIL_STORAGE_ROOT=/srv/surel` pada `.env`. Adaptor membuat struktur `cur`, `new`, dan `tmp` untuk setiap kotak surat.
4. Buat akun SQL baca-saja untuk daemon dengan menjalankan `konfigurasi/hak_baca_surel.sql` setelah mengganti kata sandi dan nama basis data. Berikan hanya SELECT pada tabel domain, akun_surel, dan akses_surel.
5. Salin peta SQL Postfix dan konfigurasi SQL Dovecot dari direktori `konfigurasi`. Sesuaikan nama basis data, host, kata sandi, jalur Maildir, dan nilai UID/GID dengan akun sistem khusus `vmail`.
6. Atur Postfix sebagai virtual mailbox, gunakan peta domain dan mailbox SQL, dan pastikan relay terbuka tidak diizinkan. Atur Dovecot untuk autentikasi SQL dengan skema BLF-CRYPT dan penyimpanan Maildir yang sama.
7. Lindungi berkas konfigurasi berisi kredensial dengan izin baca hanya untuk root. Jangan masukkan kata sandi SQL ke repositori produksi. Terapkan hak baca minimum dari `konfigurasi/hak_baca_surel.sql` dan sesuaikan nama basis data dengan `DB_NAME`.
8. Sediakan sertifikat TLS valid untuk SMTP Submission dan IMAPS. Terapkan kebijakan antispam, pembatasan koneksi, SPF, DKIM, DMARC, PTR, dan pemantauan antrean surel.
9. Pekerja antrean menjalankan pekerjaan `provisi_surel`. Status akun tetap nonaktif sampai direktori Maildir berhasil dibuat dan status akses diperbarui.
10. Kolom kuota pada panel adalah nilai target. Penegakan kuota aktual membutuhkan konfigurasi plugin quota Dovecot dan pemantauan penggunaan; jangan menyatakan kuota aktif hanya berdasarkan nilai basis data.

Pembuatan akun dan direktori Maildir sudah memiliki jalur kode. Pengiriman/penerimaan SMTP/IMAP, kepemilikan direktori oleh UID/GID vmail, TLS, kuota, antispam, dan DNS reputasi belum otomatis aktif hanya dengan menyimpan konfigurasi ini.
# Pemasangan Produksi PB Panel Kontrol

1. Siapkan Linux server yang didukung, PHP 8.2 FPM, ekstensi PDO MySQL, Composer, dan MariaDB.
2. Arahkan document root virtual host hanya ke direktori public.
3. Salin .env.example ke .env dan isi rahasia acak serta kredensial basis data.
4. Jalankan composer install --no-dev --classmap-authoritative.
5. Terapkan database/skema_lengkap.sql pada basis data khusus panel.
6. Buat pemilik pertama melalui php aplikasi/Konsol/buat_pemilik.php.
7. Aktifkan TLS, firewall, pembatasan akses administratif, pencadangan terenkripsi, dan pemantauan.
8. Jalankan pekerja antrean dengan akun sistem terpisah dan hak minimum.
9. Hubungkan adaptor infrastruktur satu per satu setelah pengujian pada lingkungan terisolasi.

Jangan membuka akses produksi sebelum pengujian autentikasi, CSRF, otorisasi, pemulihan, dan pembatasan akses berkas lulus. GitHub Pages tidak menjalankan PHP.

## Skema tambahan panel

Setelah menerapkan `database/skema_lengkap.sql`, terapkan `database/ekstensi_panel.sql` untuk tabel peladen, sesi, pembatasan masuk, kunci API, dan metrik penggunaan. Simpan `FILE_STORAGE_ROOT` di luar direktori publik dan pastikan pengguna PHP memiliki hak akses terbatas pada lokasi tersebut. Jangan menempatkan berkas pengguna di dalam `public/`.

Manajer berkas saat ini mendukung daftar folder, pembuatan folder, unggah maksimal 20 MB, unduh, dan penghapusan item kosong. Pengubahan nama, arsip, ekstraksi, editor kode, dan kuota disk masih memerlukan pengembangan lanjutan.

## Migrasi status provisioning akun

Setelah `database/skema_lengkap.sql` dan `database/ekstensi_panel.sql`, jalankan `database/penyesuaian_status_provisioning.sql` satu kali. Migrasi ini menambahkan kolom `status_provisioning` pada akun hosting sehingga status akun di panel tidak disamakan dengan keberhasilan provisioning pada peladen. Jangan menjalankan migrasi satu kali ini berulang kali.


## Menyambungkan PowerDNS Authoritative

1. Pasang PowerDNS Authoritative pada peladen DNS dan siapkan backend zona yang didukung.
2. Aktifkan API dan webserver PowerDNS. Ikat webserver pada `127.0.0.1:8081`, batasi `webserver-allow-from` ke loopback, dan tetapkan `api-key` acak.
3. Aktifkan `webserver-password` untuk lapisan autentikasi tambahan.
4. Buat proksi HTTPS lokal pada `127.0.0.1:8443` yang meneruskan permintaan ke `http://127.0.0.1:8081`. Sertifikat wajib memiliki SAN nama host internal yang digunakan panel dan rantai CA harus dipercaya PHP.
5. Isi variabel `POWERDNS_API_URL`, `POWERDNS_API_KEY`, `POWERDNS_WEB_PASSWORD`, `POWERDNS_SERVER_ID`, dan `POWERDNS_NAMESERVERS` pada berkas `.env`. Contoh nilainya ada di `.env.example`.
6. Jalankan `php aplikasi/Konsol/periksa_powerdns.php`. Lanjutkan hanya jika koneksi HTTPS, sertifikat, dan autentikasi API berhasil.
7. Jalankan pekerja antrean `php aplikasi/Konsol/pekerja_antrean.php` melalui cron atau pengelola layanan sistem. Pekerja menggunakan kunci MySQL untuk mencegah proses pekerja panel ganda.
8. Buat satu domain uji dan satu record A pada zona staging. Pastikan pekerjaan berstatus selesai dan verifikasi jawaban DNS dari nameserver otoritatif.
9. Uji perubahan nama record, perubahan jenis record, penghapusan satu record dari RRset berisi beberapa nilai, serta sinkronisasi ulang.
10. Aktifkan DNSSEC hanya pada zona uji. Ambil DNSKEY/DS dari hasil antrean, pasang DS yang benar di registrar, dan verifikasi rantai kepercayaan dengan resolver DNSSEC.
11. Sebelum menonaktifkan DNSSEC, ikuti prosedur penghapusan DS pada registrar dan tunggu propagasi agar tidak memutus validasi.

API PowerDNS bawaan menggunakan HTTP pada webserver internal; adaptor panel hanya menerima HTTPS. Jangan mengubah URL menjadi HTTP untuk mengatasi masalah sertifikat. Perbaiki proksi TLS, SAN, rantai sertifikat, atau kepercayaan CA.

Pekerjaan DNS yang sebelumnya berstatus `memerlukan_adaptor` akan dikembalikan ke antrean oleh pekerja setelah konfigurasi adaptor tersedia. Pekerjaan berstatus `gagal` tidak diulang otomatis; operator harus memeriksa log, memastikan kondisi zona, lalu membuat pekerjaan koreksi melalui panel.


## Provisioning MySQL/MariaDB pelanggan

1. Terapkan `database/provisioning_basis_data.sql` setelah `database/skema_lengkap.sql` dan `database/ekstensi_panel.sql`.
2. Buat akun layanan MySQL khusus untuk pekerja panel. Berikan hak minimum yang diperlukan untuk `CREATE DATABASE`, `CREATE USER`, `ALTER USER`, dan `GRANT`; jangan gunakan akun root aplikasi web.
3. Batasi koneksi akun provisioning melalui firewall agar hanya berasal dari peladen panel atau pekerja yang ditetapkan.
4. Isi `MYSQL_PROVISION_HOST`, `MYSQL_PROVISION_PORT`, `MYSQL_PROVISION_USER`, `MYSQL_PROVISION_PASS`, dan `MYSQL_DATABASE_PREFIX` pada `.env`.
5. Buat kunci enkripsi 32 bita acak dan simpan bentuk base64-nya pada `PANEL_ENCRYPTION_KEY`. Contoh pembangkitan melalui PHP CLI: `php -r "echo base64_encode(random_bytes(32)), PHP_EOL;"`. Jangan mengubah kunci setelah kredensial terenkripsi tersimpan kecuali seluruh kredensial dimigrasikan ulang.
6. Pembuatan basis data pelanggan akan memasukkan pekerjaan `provisi_basis_data` ke antrean. Pekerja akan membuat basis data, pengguna unik, dan hak akses yang dibatasi pada satu basis data.
7. Kredensial pelanggan disimpan terenkripsi dan hanya dikembalikan pada daftar sumber daya milik pelanggan yang masuk. Jangan menyalin nilai rahasia ke log atau tiket dukungan.
8. Hak `GRANT` pada adaptor dibatasi ke basis data yang dibuat. Penghapusan basis data dan rotasi kredensial belum disediakan pada tahap ini; jangan menghapus basis data panel sebagai pengganti prosedur penghapusan peladen.

Konfigurasi dan kode provisioning telah ditulis, tetapi layanan belum boleh dianggap aktif sebelum akun provisioning, hak SQL, jaringan, driver `pdo_mysql`, ekstensi `sodium`, dan migrasi basis data disiapkan pada lingkungan produksi.


## Provisioning kotak surat Postfix/Dovecot

1. Terapkan `database/provisioning_surel.sql` setelah skema lengkap inti. Migrasi membuat tabel hash autentikasi dan lokasi Maildir tanpa menyimpan kata sandi asli.
2. Buat direktori penyimpanan di luar document root, misalnya `/srv/surel`. Pastikan direktori sudah ada dan pekerja PHP memiliki hak tulis yang dibatasi pada akar tersebut.
3. Atur `MAIL_STORAGE_ROOT=/srv/surel` pada `.env`. Adaptor membuat struktur `cur`, `new`, dan `tmp` untuk setiap kotak surat.
4. Buat akun SQL baca-saja untuk daemon dengan menjalankan `konfigurasi/hak_baca_surel.sql` setelah mengganti kata sandi dan nama basis data. Berikan hanya SELECT pada tabel domain, akun_surel, dan akses_surel.
5. Salin peta SQL Postfix dan konfigurasi SQL Dovecot dari direktori `konfigurasi`. Sesuaikan nama basis data, host, kata sandi, jalur Maildir, dan nilai UID/GID dengan akun sistem khusus `vmail`.
6. Atur Postfix sebagai virtual mailbox, gunakan peta domain dan mailbox SQL, dan pastikan relay terbuka tidak diizinkan. Atur Dovecot untuk autentikasi SQL dengan skema BLF-CRYPT dan penyimpanan Maildir yang sama.
7. Lindungi berkas konfigurasi berisi kredensial dengan izin baca hanya untuk root. Jangan masukkan kata sandi SQL ke repositori produksi.
8. Sediakan sertifikat TLS valid untuk SMTP Submission dan IMAPS. Terapkan kebijakan antispam, pembatasan koneksi, SPF, DKIM, DMARC, PTR, dan pemantauan antrean surel.
9. Pekerja antrean menjalankan pekerjaan `provisi_surel`. Status akun tetap nonaktif sampai direktori Maildir berhasil dibuat dan status akses diperbarui.
10. Kolom kuota pada panel dipetakan ke `quota_rule` pada userdb Dovecot. Penegakan aktual memerlukan plugin quota aktif, Maildir yang didukung, dan konfigurasi daemon yang sesuai; jangan menyatakan kuota aktif hanya berdasarkan nilai basis data.

Pembuatan akun dan direktori Maildir sudah memiliki jalur kode. Pengiriman/penerimaan SMTP/IMAP, kepemilikan direktori oleh UID/GID vmail, TLS, kuota, antispam, dan DNS reputasi belum otomatis aktif hanya dengan menyimpan konfigurasi ini.


## Penerapan FTPS pelanggan

1. Terapkan `database/provisioning_ftp.sql` satu kali setelah `database/skema_lengkap.sql`.
2. Buat direktori `/srv/ftp` di luar document root dan atur kepemilikan serta izin berdasarkan UID/GID virtual yang dipilih.
3. Isi `FTP_STORAGE_ROOT=/srv/ftp` pada lingkungan pekerja.
4. Pasang ProFTPD dengan modul SQL MySQL dan TLS yang sesuai dengan distribusi.
5. Buat akun basis data `pb_ftp_baca` melalui `konfigurasi/hak_baca_ftp.sql`; ganti kata sandi contoh dan batasi akses ke loopback.
6. Sesuaikan nama basis data, sertifikat, jalur log, UID/GID, rentang port pasif, dan sintaks modul dengan versi ProFTPD yang benar-benar dipasang.
7. Sertakan konfigurasi `konfigurasi/proftpd_panel.conf` dari konfigurasi utama, lalu validasi konfigurasi menggunakan utilitas pemeriksa konfigurasi ProFTPD pada server.
8. Buka port kontrol dan rentang port pasif yang telah ditetapkan pada firewall. Jangan membuka FTP tanpa TLS.
9. Jalankan pekerja antrean dengan identitas sistem yang memiliki akses tulis terbatas ke `FTP_STORAGE_ROOT`.
10. Buat akun uji internal dan verifikasi chroot, autentikasi TLS, unggah, unduh, dan batas akses sebelum layanan dibuka ke pelanggan.

Konfigurasi ProFTPD di repositori merupakan templat integrasi yang perlu diselaraskan dengan versi modul dan skema autentikasi server. Adaptor panel menyiapkan direktori dan status basis data; adaptor tidak mengubah kepemilikan sistem dengan `chown`, tidak mengubah firewall, dan tidak memasang daemon. SFTP OpenSSH masih merupakan pekerjaan terpisah.

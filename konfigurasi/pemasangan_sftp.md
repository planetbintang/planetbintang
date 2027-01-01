# Pemasangan SFTP pelanggan

## Prasyarat sistem

1. Gunakan Linux dengan OpenSSH yang mendukung `internal-sftp`, PHP CLI, utilitas akun sistem, dan sudo.
2. Buat grup sistem `pb_sftp` dan rentang UID khusus mulai 10000 yang tidak tumpang tindih dengan akun lain.
3. Buat `/srv/pelanggan_sftp` dan `/etc/ssh/authorized_keys` sebagai direktori milik root, mode 0755 untuk akar chroot dan 0750 atau lebih ketat untuk direktori kunci.
4. Pasang helper ke `/opt/planetbintang/pb_panel_kontrol/aplikasi/Konsol/pengelola_sftp_terbatas.php`; pemilik root:root, tidak dapat ditulis oleh www-data.
5. Buat aturan sudoers dari berkas contoh menggunakan `visudo -cf`; ganti nama pengguna layanan web sesuai sistem.
6. Atur `SFTP_HELPER_PATH`, `SFTP_SUDO_PATH`, dan `SFTP_PHP_PATH` pada lingkungan pekerja.
7. Terapkan `database/provisioning_sftp.sql` setelah migrasi FTP.
8. Sertakan konfigurasi `sshd_sftp_panel.conf` pada konfigurasi OpenSSH, periksa sintaks konfigurasi sebelum memuat ulang layanan.
9. Pastikan direktori chroot milik root dan tidak dapat ditulis akun SFTP. Hanya subdirektori `data` yang dapat ditulis pelanggan.
10. Buka port SSH yang ditentukan dan batasi akses jaringan sesuai kebijakan peladen.

## Model keamanan

Akun menggunakan kunci publik SSH; kata sandi SSH dinonaktifkan pada blok Match. Shell interaktif, terminal, penerusan TCP, X11, agent forwarding, dan tunnel dinonaktifkan. Helper hanya menerima operasi pembuatan dengan nama akun yang dibatasi pola, kunci publik dengan jenis yang diizinkan, dan direktori tetap. Perintah sistem dijalankan melalui daftar argumen tanpa shell. Jangan izinkan akun web mengubah helper, sudoers, direktori induk, atau konfigurasi OpenSSH.

## Batas penerapan

Adaptor SFTP hanya memanggil helper administratif yang dipasang terpisah. Migrasi menambahkan penyimpanan kunci publik dan status akses; helper belum otomatis mengatur kuota disk, firewall, atau rotasi kunci. Pengelolaan pencabutan kunci perlu dilakukan melalui prosedur administratif sampai endpoint pencabutan panel diterapkan. Jangan menganggap SFTP aktif sebelum OpenSSH, sudoers, direktori sistem, dan migrasi dikonfigurasi di peladen.

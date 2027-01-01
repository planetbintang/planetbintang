# phpMyAdmin — Aplikasi Sistem SUMBER OS

Aplikasi desktop ini menyediakan pintasan dan panel informasi untuk phpMyAdmin. Mesin phpMyAdmin yang sesungguhnya berjalan pada server PHP + Apache + MySQL/MariaDB; antarmuka desktop statis atau GitHub Pages tidak dapat menjalankan PHP.

## Instalasi pada server Debian 13

1. Salin folder ini ke server atau unggah melalui File Manager.
2. Masuk ke server melalui SSH.
3. Jalankan:

```bash
sudo bash system/apps/phpmyadmin/install.sh
```

Skrip memasang paket Debian `phpmyadmin`, Apache, PHP dan modul yang diperlukan, MariaDB, mengaktifkan konfigurasi Apache, lalu memeriksa konfigurasi layanan.

## Konfigurasi setelah instalasi

- URL lokal: `http://127.0.0.1/phpmyadmin/`
- Untuk akses publik, pasang TLS/HTTPS terlebih dahulu.
- Batasi endpoint administrasi ke VPN atau alamat IP administrator melalui firewall/reverse proxy.
- Gunakan akun database dengan hak minimum yang diperlukan.
- Jangan mengaktifkan login database anonim atau mengekspos kredensial di JavaScript, HTML, Git, maupun file konfigurasi publik.
- Paket Debian mengelola konfigurasi utama di `/etc/phpmyadmin/`; jangan menimpa file konfigurasi paket tanpa meninjau perubahan.

## Integrasi desktop

Di desktop SUMBER OS, buka **Aplikasi → phpMyAdmin** lalu pilih **Buka phpMyAdmin** setelah server dipasang dan dapat dijangkau. Pintasan membuka `/phpmyadmin/` pada host yang sama.

## Batasan

Installer ini hanya berjalan pada server Debian 13 dengan akses root dan koneksi repositori paket. Ia tidak dapat dijalankan dari GitHub Pages/browser dan tidak mengklaim bahwa server telah terpasang sampai administrator menjalankan skrip pada host sebenarnya.

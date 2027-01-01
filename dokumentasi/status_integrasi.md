# Status Integrasi Infrastruktur

| Komponen | Status | Ketergantungan |
|---|---|---|
| Antarmuka panel | Fondasi tersedia | PHP dan Twig |
| Autentikasi | Fondasi tersedia | Basis data dan Composer |
| Domain | API dasar tersedia | Basis data dan adaptor peladen |
| DNS | Adaptor PowerDNS tersedia; belum diuji pada peladen target | API PowerDNS melalui HTTPS, proksi TLS, token API, nameserver, pekerja antrean, dan verifikasi DNSSEC |
| Surel | Adaptor Maildir dan skema autentikasi Postfix/Dovecot ditulis; daemon belum dikonfigurasi pada peladen | Penyimpanan Maildir, Postfix, Dovecot, akun SQL baca-saja, TLS, kuota, DNS surel |
| Basis data pelanggan | Adaptor provisioning MySQL/MariaDB ditulis; belum tervalidasi pada peladen target | Akun provisioning khusus, tabel kredensial terenkripsi, pekerja antrean, kunci enkripsi Sodium |
| FTP/SFTP | Belum terhubung | Server SFTP dan pengelola akun |
| Berkas | Penjaga jalur tersedia | Penyimpanan terisolasi |
| Cadangan | Skema tersedia | Penyimpanan dan pekerja terjadwal |
| TLS | Skema tersedia | ACME dan pengelola sertifikat |
| WHM pelanggan dan paket | Skema tersedia | Kebijakan kuota dan adaptor server |

Status fondasi kode tidak sama dengan layanan produksi aktif. Jangan menampilkan atau mengiklankan adaptor sebagai aktif sebelum uji integrasi berhasil.


## Rincian status DNS terbaru

Kode adaptor PowerDNS Authoritative sudah tersedia pada `aplikasi/Layanan/AdaptorPowerDns.php`. Sinkronisasi zona, RRset, pembuatan zona, penghapusan RRset lama, antrean DNSSEC, pembacaan DNSKEY/DS publik, dan perintah pemeriksaan koneksi telah dibuat. Pekerja antrean memproses pekerjaan DNS ketika konfigurasi adaptor tersedia dan menahan pekerjaan layanan lain yang belum memiliki adaptor.

Status tetap **belum tervalidasi produksi** sampai `periksa_powerdns.php` berhasil pada peladen sebenarnya, uji zona staging lulus, resolusi publik terbukti, serta DS DNSSEC tervalidasi dari resolver eksternal. Adaptor BIND belum dibuat.


## Rincian status surel terbaru

Pembuatan kotak surat melalui panel kini memvalidasi kepemilikan domain, menghash kata sandi dengan bcrypt, membuat pekerjaan antrean, menyiapkan direktori Maildir melalui adaptor PHP, dan mengaktifkan akun setelah pekerjaan selesai. Peta SQL Postfix untuk domain/kotak surat serta kueri autentikasi Dovecot telah disediakan. Daemon, TLS, akun baca-saja, izin UID/GID, kuota, antispam, DKIM, PTR, SPF, dan DMARC tetap memerlukan konfigurasi peladen. Kode belum dinyatakan sebagai layanan SMTP/IMAP produksi aktif.


## FTPS pelanggan — fondasi ditambahkan

Panel kini menerima akun FTP dengan kata sandi yang di-hash bcrypt, menyimpan akses virtual, membuat pekerjaan `provisi_ftp`, dan menyiapkan direktori pelanggan melalui `AdaptorFtp`. Konfigurasi contoh ProFTPD SQL/TLS, akun basis data baca-saja, migrasi akses, sesi, audit, dan izin IP tersedia. Tahap ini belum mengaktifkan SFTP OpenSSH, penegakan kuota, pembatasan IP oleh daemon, atau audit transfer aktual. Status FTPS tidak boleh dianggap aktif sebelum ProFTPD, modul SQL/TLS, sertifikat, kepemilikan direktori, firewall, dan koneksi basis data dipasang serta diverifikasi pada peladen.


## SFTP pelanggan — fondasi provisioning ditambahkan

Formulir akun FTP kini menerima kunci publik SSH opsional. Kunci publik dan sidik jari disimpan pada tabel akses SFTP; antrean terpisah menjalankan adaptor yang memanggil helper administratif terbatas melalui sudo. Helper menggunakan daftar argumen tanpa shell, nama akun sistem berpola, UID khusus, direktori chroot tetap, direktori data yang dapat ditulis, dan berkas authorized_keys milik root. Konfigurasi OpenSSH dan panduan pemasangan tersedia.

Status ini adalah fondasi kode. SFTP belum aktif sampai helper dipasang sebagai root-owned, sudoers divalidasi, grup dan direktori sistem dibuat, migrasi diterapkan, konfigurasi OpenSSH diperiksa, dan daemon dimuat ulang secara administratif. Panel belum menyediakan pencabutan kunci, rotasi kunci, kuota filesystem, atau pembatasan jaringan per akun.


## Pencabutan akses SFTP pelanggan

Alur pencabutan kunci publik kini tersedia pada panel untuk akun milik pelanggan yang sedang masuk. Pengendali memverifikasi kepemilikan akun, membuat pekerjaan `cabut_sftp`, dan menulis audit. Pekerja menjalankan operasi pencabutan pada helper root terbatas. Adaptor mengubah status akses menjadi nonaktif dan menyimpan riwayat pencabutan. Antrean pencabutan yang tertahan dipulihkan ketika helper tersedia kembali.

Pencabutan menghapus kunci publik dari berkas otorisasi untuk mencegah autentikasi baru. Sesi SFTP yang telah terautentikasi tidak otomatis diputus. Pemutusan sesi aktif, rotasi kunci melalui panel, kuota filesystem, dan pembatasan jaringan per akun masih menjadi pekerjaan lanjutan. Fitur ini belum dinyatakan aktif di server produksi sebelum konfigurasi helper dan OpenSSH diterapkan.


## Rotasi kunci publik SFTP

Panel kini menyediakan tindakan **Rotasi kunci** untuk akun SFTP aktif. Pelanggan menempelkan kunci publik baru; panel memvalidasi format, memverifikasi kepemilikan akun, lalu membuat pekerjaan `putar_sftp`. Pekerja meneruskan kunci ke helper administratif. Helper mengganti berkas kunci secara atomik, kemudian adaptor memperbarui sidik jari SHA-256, kunci publik tersimpan, dan riwayat audit. Kunci privat tidak pernah dikirim ke panel.

Rotasi mengganti satu kunci yang terpasang, bukan menambahkan beberapa kunci paralel. Kunci lama berhenti berlaku setelah berkas otorisasi diganti dan layanan membaca perubahan tersebut. Jika pekerja belum memproses antrean, kunci lama masih berlaku. Uji pada server produksi, pemulihan lintas kegagalan helper dan basis data, serta mekanisme rollback rotasi masih perlu diselesaikan.

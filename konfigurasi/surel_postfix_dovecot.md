# Integrasi Postfix dan Dovecot

Panel menyimpan identitas domain pada tabel `domain`, akun pada `akun_surel`, dan autentikasi pada `akses_surel`. Postfix menggunakan peta domain dan kotak surat SQL. Dovecot menggunakan kueri autentikasi SQL dengan skema kata sandi BLF-CRYPT (bcrypt).

## Pemetaan Postfix
- Salin `postfix_virtual_mailbox_domains.cf` dan `postfix_virtual_mailbox_maps.cf` ke direktori konfigurasi Postfix.
- Ubah kredensial akun baca-saja; berikan hanya SELECT pada `domain`, `akun_surel`, dan `akses_surel`.
- Batasi izin berkas konfigurasi menjadi hanya dapat dibaca root.
- Atur `virtual_mailbox_domains` dan `virtual_mailbox_maps` agar memakai peta MySQL tersebut.
- Pastikan domain virtual tidak diperlakukan sebagai akun Unix lokal.

## Autentikasi Dovecot
- Gunakan `dovecot_surel_sql.conf.ext` sebagai sumber autentikasi SQL dan sesuaikan jalur berkas.
- Aktifkan mekanisme autentikasi yang aman dan TLS untuk IMAP/POP3/Submission.
- UID dan GID pada contoh adalah nilai contoh operasional; samakan dengan akun sistem khusus `vmail` pada peladen.
- Atur lokasi Maildir ke akar penyimpanan yang sama dengan `MAIL_STORAGE_ROOT`.
- Pastikan proses pekerja dapat membuat direktori dengan izin yang sesuai untuk pengguna sistem `vmail`.

## Penyimpanan dan kuota
- Set `MAIL_STORAGE_ROOT` ke direktori absolut di luar document root web.
- Pekerja membuat struktur Maildir `cur`, `new`, dan `tmp` tanpa menjalankan perintah shell.
- Terapkan kuota Dovecot secara terpisah; kolom kuota panel menjadi nilai target dan bukan bukti kuota filesystem telah diberlakukan.
- Jangan membuka akses tulis tabel kepada Postfix/Dovecot. Akun layanan surel hanya memerlukan SELECT.

## Keamanan
- Gunakan akun SQL baca-saja untuk daemon.
- Lindungi semua berkas konfigurasi yang memuat kata sandi.
- Gunakan TLS sertifikat valid pada SMTP Submission dan IMAPS.
- Terapkan pembatasan koneksi, antispam, SPF, DKIM, DMARC, PTR, dan kebijakan relay pada MTA.
- Jangan mengaktifkan relay terbuka.
- Hash kata sandi kotak surat dibuat dengan bcrypt dan diverifikasi Dovecot menggunakan BLF-CRYPT.

Pembuatan kotak surat pada panel dan pembuatan direktori Maildir telah diintegrasikan melalui antrean. Konfigurasi daemon tetap perlu dipasang oleh administrator peladen; kuota Dovecot, DKIM, DNS publik, dan penerimaan/pengiriman eksternal belum dinyatakan aktif otomatis.

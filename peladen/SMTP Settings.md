# SMTP Settings

Konfigurasi hostname, port 25/465/587, STARTTLS/SSL, autentikasi, ukuran pesan, relay, rate limit, dan queue management.

Konfigurasi dasar disimpan lokal pada browser. Test Connection memanggil `POST /api/smtp/test`; koneksi SMTP harus dilakukan oleh backend, bukan browser. Jangan simpan password/token pada localStorage.
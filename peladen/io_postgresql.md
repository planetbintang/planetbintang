# PostgreSQL — Database Management

**HTML:** `.L/postgresql.html`  
**Dokumentasi:** `.L/postgresql.md`  
**Navigasi:** tautan antarmodul menggunakan path relatif `./`.

## Tujuan
Manage PostgreSQL host credentials, SSL, pool sizing, extensions, schemas, and connection diagnostics.

## Fitur
- Konfigurasi: Host, port, database, username, password, pool size, timeout, SSL, auto-reconnect, and replica routing.
- Connection pool (10–100), timeout, SSL/TLS, auto-reconnect, retry, read-only, dan query logging.
- Tombol **Test Connection**, **Save Configuration**, dan **Reset**.
- Ringkasan status dan tabel aktivitas.
- Navigasi ke seluruh 11 modul Database Management lainnya.
- Desain responsif untuk desktop dan perangkat seluler.
- Konfigurasi non-rahasia disimpan pada `localStorage`; password tidak disimpan.

## Integrasi dan keamanan
Halaman ini adalah frontend mandiri. Pengujian koneksi saat ini melakukan validasi lokal/simulasi UI, bukan koneksi jaringan ke database. Untuk produksi, hubungkan ke API backend yang aman. Simpan rahasia hanya di server/secret manager, terapkan autentikasi dan otorisasi, validasi input di server, dan jangan menaruh kredensial database di JavaScript sisi klien.

## Menjalankan
Sajikan proyek melalui web server lalu buka `./postgresql.html`. Navigasi relatif menjaga pengguna tetap di direktori `.L`.

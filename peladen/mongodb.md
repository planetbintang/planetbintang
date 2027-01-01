# MongoDB — Database Management

**HTML:** `.L/mongodb.html`  
**Dokumentasi:** `.L/mongodb.md`  
**Navigasi:** tautan antarmodul menggunakan path relatif `./`.

## Tujuan
Configure MongoDB URI, replica set, authentication database, TLS, read preference, and document collections.

## Fitur
- Konfigurasi: Connection URI, database, username, password, auth source, replica set, TLS, and read preference.
- Connection pool (10–100), timeout, SSL/TLS, auto-reconnect, retry, read-only, dan query logging.
- Tombol **Test Connection**, **Save Configuration**, dan **Reset**.
- Ringkasan status dan tabel aktivitas.
- Navigasi ke seluruh 11 modul Database Management lainnya.
- Desain responsif untuk desktop dan perangkat seluler.
- Konfigurasi non-rahasia disimpan pada `localStorage`; password tidak disimpan.

## Integrasi dan keamanan
Halaman ini adalah frontend mandiri. Pengujian koneksi saat ini melakukan validasi lokal/simulasi UI, bukan koneksi jaringan ke database. Untuk produksi, hubungkan ke API backend yang aman. Simpan rahasia hanya di server/secret manager, terapkan autentikasi dan otorisasi, validasi input di server, dan jangan menaruh kredensial database di JavaScript sisi klien.

## Menjalankan
Sajikan proyek melalui web server lalu buka `./mongodb.html`. Navigasi relatif menjaga pengguna tetap di direktori `.L`.

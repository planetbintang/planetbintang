# Peladen API WebPanel PlanetBintang

## Isi sistem
- peladen.mjs: API HTTP, autentikasi Bearer Token, CRUD koleksi, status mesin, audit sesi, dan perintah informasi terbatas.
- konfigurasi.mjs: konfigurasi melalui variabel lingkungan.
- penyimpanan.mjs: penyimpanan koleksi dengan penulisan atomik.
- mulai.sh: pemanggil proses Node.js.
- planetbintang_peladen.service: layanan systemd untuk VPS.
- .env.contoh: format konfigurasi nonrahasia.

## Pemasangan VPS
1. Salin isi folder peladen ke /opt/planetbintang-webpanel.
2. Buat token dengan openssl rand -hex 32.
3. Salin .env.contoh ke /etc/planetbintang-webpanel.env dan isi PANEL_TOKEN.
4. Siapkan data: install -d -o www-data -g www-data -m 700 /var/lib/planetbintang-webpanel/data.
5. Salin planetbintang_peladen.service ke /etc/systemd/system/.
6. Jalankan systemctl daemon-reload && systemctl enable --now planetbintang_peladen.
7. Pasang proksi HTTPS menuju 127.0.0.1:8787. Jangan buka port 8787 langsung ke internet.
8. Pada Pengaturan WebPanel, masukkan alamat dasar HTTPS API dan token, simpan, lalu tekan Uji sambungan.

## API
- GET /status: pemeriksaan kesehatan.
- GET /data: daftar kelompok data.
- GET /data/{koleksi}: membaca koleksi.
- POST /data/{koleksi}: menambah entri.
- PUT /data/{koleksi}: menyinkronkan koleksi atau memperbarui entri berdasarkan id.
- DELETE /data/{koleksi}?id=...: menghapus entri.
- POST /terminal/permintaan: hanya menerima status, waktu, versi, daftar_layanan. Tidak ada shell bebas.
- GET /audit: audit dalam memori proses.

Semua rute selain /status memerlukan Authorization: Bearer TOKEN. Data disimpan sebagai berkas .db berformat JSON dengan penulisan atomik. Antarmuka mengunduh koleksi peladen ketika Uji sambungan berhasil dan mengirim perubahan CRUD ke peladen.

## Keamanan dan batas
Gunakan HTTPS, batasi PANEL_ASAL, jalankan proses sebagai akun tanpa hak administratif, lindungi berkas lingkungan, dan cadangkan direktori data. Audit saat ini berada di memori dan hilang saat proses dimulai ulang; audit persisten perlu diterapkan sebelum operasi produksi multiadministrator. GitHub Pages hanya menyajikan antarmuka. DNS registrar, sertifikat, email, FTP, firewall, dan kontrol daemon sistem belum melakukan perubahan langsung ke penyedia.

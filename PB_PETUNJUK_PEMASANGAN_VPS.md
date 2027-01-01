# PB PETUNJUK PEMASANGAN VPS √

## Tujuan

Panduan ini mengubah paket kode PB menjadi layanan yang dapat dijalankan
pada mesin Linux yang dimiliki atau disewa pemilik. GitHub menyimpan kode;
mesin Linux menjalankan layanan. Kode tidak menyediakan CPU, RAM, disk,
alamat IP publik, listrik, atau sambungan internet dengan sendirinya.

## Kebutuhan mesin

- Linux server 64 bit yang didukung.
- Akses administrator mesin untuk pemasangan awal.
- Docker Engine dan Docker Compose Plugin.
- Domain atau subdomain yang diarahkan ke alamat IP mesin.
- Sertifikat TLS untuk domain API.
- Akun GitHub pemilik untuk OAuth.
- Port jaringan 443 terbuka; port 8080 hanya untuk loopback lokal.

## Tahap A: siapkan mesin

Masuk ke mesin Linux melalui konsol penyedia atau SSH. Perbarui sistem
operasi dan pasang Docker Engine beserta Compose Plugin dari dokumentasi
resmi distribusi Linux yang digunakan. Jangan menaruh kunci SSH privat
di repositori atau percakapan.

Buat direktori layanan:

```sh
sudo mkdir -p /opt/pb_peladen_mandiri
sudo chown "$USER":"$USER" /opt/pb_peladen_mandiri
```

Ambil kode dari cabang pusat:

```sh
git clone --branch io https://github.com/planetbintang/pb_.git /tmp/pb_sumber
cp -R /tmp/pb_sumber/pb_peladen_mandiri/. /opt/pb_peladen_mandiri/
```

## Tahap B: rahasia privat

Masuk ke direktori:

```sh
cd /opt/pb_peladen_mandiri
cp lingkungan.contoh .env
chmod 600 .env
```

Edit .env langsung pada mesin. Ganti kata sandi basis data dengan nilai
acak panjang. Isi Client ID, Client Secret, URL callback HTTPS, dan asal
situs HTTPS yang benar. Jangan pernah mengunggah .env.

Daftarkan OAuth App melalui GitHub Developer Settings. Callback URL
harus sama persis dengan PB_GITHUB_CALLBACK_URL. Simpan rahasia OAuth
hanya pada mesin peladen. Batasi izin OAuth ke read:user.

## Tahap C: DNS dan HTTPS

Buat catatan DNS A atau AAAA untuk subdomain API menuju alamat IP mesin.
Pasang Nginx dan sertifikat TLS yang valid pada mesin. Sesuaikan
nginx_pb.contoh dengan nama domain dan jalur sertifikat sebenarnya.
Aktifkan konfigurasi Nginx, periksa sintaks, lalu muat ulang Nginx.

Jangan membuka port PostgreSQL ke internet. Port API 8080 hanya terikat
ke 127.0.0.1 pada konfigurasi Compose. Akses publik harus melewati HTTPS.

## Tahap D: jalankan layanan

Jalankan pemeriksaan konfigurasi:

```sh
docker compose --env-file .env config
```

Bangun dan mulai layanan:

```sh
docker compose --env-file .env up -d --build
```

Periksa status:

```sh
docker compose --env-file .env ps
curl --fail https://api.DOMAIN_MILIK_ANDA/api/pb/status
```

Atau gunakan perintah bantu PB:

```sh
sh pb_status.sh
sh pb_log.sh pb_api
sh pb_cadangkan.sh
sh pb_henti.sh
```

## Tahap E: uji autentikasi

Buka URL berikut melalui browser:

`https://api.DOMAIN_MILIK_ANDA/api/auth/github`

Pastikan GitHub hanya mengizinkan akun pemilik yang telah ditetapkan.
Setelah callback sukses, uji pemeriksaan sesi melalui browser yang sama
pada `/api/auth/sesi`. Uji keluar melalui permintaan POST ke
`/api/auth/keluar`. Uji akun lain dan pastikan akun tersebut ditolak.

## Tahap F: pemeliharaan

- Cadangkan basis data secara teratur dan simpan salinan di lokasi terpisah.
- Uji pemulihan cadangan, bukan hanya pembuatan cadangan.
- Perbarui citra dasar dan dependensi setelah meninjau perubahan.
- Pantau ruang disk, memori, CPU, log, masa berlaku sertifikat, dan DNS.
- Terapkan firewall dan batasi akun administrator.
- Rotasi rahasia jika ada dugaan kebocoran.
- Jangan aktifkan terminal jarak jauh atau operasi berkas tanpa otorisasi.

## Batas status

Menambahkan berkas dan mengirim commit ke GitHub tidak menjalankan
kontainer pada mesin mana pun. Status VPS baru dapat disebut aktif setelah
mesin tersedia, DNS dan TLS siap, konfigurasi rahasia diisi, kontainer
berjalan, pemeriksaan kesehatan berhasil, serta autentikasi diuji.

## Integrasi berikutnya

Setelah API pusat teruji pada domain HTTPS, halaman PB dapat diarahkan ke
API tersebut. Integrasi repositori, File Manager jarak jauh, penyimpanan
objek, terminal administrasi terbatas, dan hosting situs harus dibangun
sebagai modul terpisah dengan izin pemilik, audit, batas kapasitas, dan
mekanisme pemulihan. Jangan menganggap layanan tersebut sudah tersedia
hanya karena alamat logis pb:// telah didaftarkan.

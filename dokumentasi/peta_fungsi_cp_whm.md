# Peta Fungsi PB Panel Kontrol

PB Panel Kontrol dirancang untuk menyediakan fungsi administrasi yang sekelas dengan cPanel dan WHM. Kesetaraan fitur tidak berarti seluruh layanan sistem operasi dapat dijalankan hanya oleh PHP.

## Panel pelanggan
- Ringkasan akun, penggunaan sumber daya, dan status layanan.
- Domain utama, domain tambahan, alias, dan subdomain.
- Pengelolaan zona DNS dan catatan A, AAAA, CNAME, MX, TXT, NS, SRV, serta CAA.
- Kotak surel, kuota, dan pengaturan layanan surel.
- Basis data dan pengguna basis data.
- Akun FTP dan pembatasan direktori.
- Manajer berkas, izin, unggah, unduh, arsip, dan ekstraksi.
- Cadangan, pemulihan, dan penjadwalan.
- Sertifikat TLS, pembaruan, dan status masa berlaku.
- Pengalihan URL, halaman kesalahan, dan pengaturan PHP.
- Catatan akses, penggunaan, dan keamanan.

## Panel administrator WHM
- Pengguna, peran, status, dan sesi masuk.
- Paket hosting, batas sumber daya, dan fitur paket.
- Pembuatan, penangguhan, dan pengakhiran akun hosting.
- Pemetaan akun ke peladen dan layanan.
- Pemantauan CPU, memori, disk, lalu lintas, dan proses.
- Antrean pekerjaan dan catatan audit.
- Pengaturan layanan, kunci API, dan integrasi adaptor.
- Pemeriksaan kesehatan layanan dan status koneksi infrastruktur.

## Batas integrasi
Operasi DNS memerlukan PowerDNS atau BIND. Operasi surel memerlukan layanan SMTP dan IMAP. Pembuatan basis data memerlukan hak administratif pada MySQL atau MariaDB. FTP memerlukan server FTP/SFTP. TLS otomatis memerlukan klien ACME dan akses ke server web. Kuota, proses, firewall, akun sistem, dan pemantauan memerlukan agen peladen dengan hak minimum yang terukur.

Adaptor harus menggunakan daftar perintah yang diizinkan, validasi parameter, batas waktu, pencatatan audit, dan tidak boleh menjalankan perintah shell dari masukan pengguna. Rahasia layanan disimpan di pengelola rahasia atau variabel lingkungan, bukan di repositori.

## Pemasangan skema tambahan
Setelah skema inti diterapkan, jalankan database/ekstensi_panel.sql. Jangan jalankan skema pada basis data produksi sebelum membuat cadangan dan meninjau hak pengguna basis data.

## Rincian siklus hidup akun WHM

### Pembuatan akun
- Administrator memilih pengguna berstatus aktif dengan peran pelanggan atau reseller.
- Administrator memilih paket hosting yang berstatus aktif.
- Nama akun divalidasi menjadi 3–32 karakter, diawali huruf kecil, lalu diikuti huruf kecil, angka, atau garis bawah.
- Kuota disk awal disalin dari batas paket.
- Sistem menolak pembuatan akun kedua untuk pengguna yang sama pada rancangan akun tunggal saat ini.
- Pembuatan akun, antrean provisioning, dan catatan audit dilakukan dalam satu transaksi basis data.
- Data antrean membawa identitas akun dan batas paket untuk diproses adaptor.

### Penangguhan dan pengaktifan
- Hanya pemilik dan administrator yang dapat mengubah status akun.
- Sistem mengunci baris akun selama transaksi agar perubahan bersamaan tidak saling menimpa.
- Status akun panel diperbarui dan pekerjaan peladen dimasukkan ke antrean.
- Perubahan pada peladen belum dianggap selesai sampai adaptor mengonfirmasi hasilnya.

### Perubahan paket
- Paket tujuan harus aktif.
- Kuota disk akun diperbarui mengikuti paket yang dipilih.
- Perubahan paket dimasukkan ke antrean dan dicatat dalam audit.
- Batas domain, basis data, surel, dan FTP diperiksa pada saat sumber daya baru dibuat.

### Antrean provisioning
- Dasbor WHM menampilkan 30 pekerjaan terakhir.
- Status pekerjaan inti: menunggu, berjalan, selesai, gagal, atau memerlukan adaptor.
- Pekerja antrean saat ini menahan pekerjaan pada status memerlukan adaptor jika adaptor belum tersedia.
- Tidak ada eksekusi perintah sistem operasi dari parameter permintaan HTTP.

### Batas paket yang ditegakkan
- Domain: maksimum domain paket.
- Basis data: maksimum basis data paket.
- Surel: maksimum akun surel paket.
- FTP: maksimum akun FTP paket.
- Kuota disk akun mengikuti nilai paket pada saat pembuatan atau perubahan paket.

### Hal yang belum tersedia
- Banyak akun hosting per pelanggan dan kebijakan reseller bertingkat.
- Pembagian kuota disk lintas direktori dan pengukuran pemakaian nyata.
- Penghentian proses, isolasi akun Linux, pembuatan virtual host, dan konfigurasi DNS aktif.
- Pembatalan antrean, percobaan ulang terjadwal, dead-letter queue, dan kunci idempotensi.
- Pengembalian otomatis status panel jika provisioning peladen gagal.

## Administrasi pengguna dan peran

- Halaman Pengguna dan Peran hanya dapat dibuka pemilik atau administrator.
- Daftar pengguna menampilkan maksimal 300 akun terbaru tanpa pernah mengirim hash kata sandi.
- Pembuatan pengguna memerlukan nama, surel yang sah, kata sandi awal minimal 12 karakter, peran, dan status.
- Kata sandi disimpan menggunakan Argon2id.
- Peran yang dapat dibuat: pelanggan, reseller, operator, pemantau, dan administrator.
- Hanya pemilik panel yang dapat memberikan peran administrator.
- Pembuatan pengguna dicatat dalam catatan audit.
- Akun dengan peran pelanggan atau reseller aktif tersedia sebagai sasaran pembuatan akun WHM.
- Penghapusan akun dan perubahan peran/status yang sudah ada belum disediakan pada antarmuka ini.

- Status akun (`aktif`, `ditangguhkan`, `dihapus`) dipisahkan dari status provisioning (`belum_diproses`, `menunggu`, `berjalan`, `selesai`, `gagal`, `memerlukan_adaptor`).
- Pekerja antrean memperbarui status provisioning menjadi `memerlukan_adaptor` ketika adaptor belum tersedia; status ini tidak boleh dianggap sebagai provisioning berhasil.
- Penurunan paket ditolak jika jumlah domain, basis data, surel, FTP, atau pemakaian disk terakhir melampaui batas paket tujuan.


## DNS Manager — fungsi yang telah diterapkan

- Pengguna masuk hanya dapat membaca dan mengubah zona untuk domain yang terdaftar atas identitas akunnya sendiri.
- Domain berstatus ditangguhkan tidak dapat diubah melalui DNS Manager.
- Catatan yang didukung: A, AAAA, CNAME, MX, TXT, NS, SRV, dan CAA.
- Nama host dibatasi pada akar domain atau subdomain dari domain terpilih.
- Record A dan AAAA divalidasi sebagai alamat IPv4 dan IPv6.
- CNAME dan NS divalidasi sebagai nama host tujuan.
- MX mewajibkan host tujuan dan prioritas.
- SRV memvalidasi bobot, port, dan host tujuan; prioritas disimpan pada kolom prioritas.
- CAA menerima flag 0 atau 128 dan tag issue, issuewild, atau iodef.
- TTL dibatasi 60–604800 detik.
- Prioritas dibatasi 0–65535 dan hanya digunakan pada MX atau SRV.
- CNAME tidak dapat berdampingan dengan record lain pada nama host yang sama dan tidak dapat ditempatkan pada akar domain.
- Pembuatan, perubahan, dan penghapusan memakai transaksi dan penguncian baris domain.
- Setiap perubahan menghasilkan pekerjaan terapan DNS di antrean dan catatan audit.
- Antarmuka menampilkan daftar record dan 20 pekerjaan penerapan terakhir per domain.
- Endpoint API: GET dan POST /api/dns/zona. Operasi POST: buat, ubah, hapus.
- Token CSRF wajib untuk seluruh operasi perubahan.
- Perubahan basis data belum berarti DNS publik telah berubah. Adaptor PowerDNS atau BIND harus mengambil antrean, menerapkan zona, lalu mengonfirmasi hasil.
- Penerapan DNSSEC, transfer zona, pemeriksaan propagasi publik, dan rollback konfigurasi belum tersedia sebelum adaptor DNS dipasang dan diuji.

## Instalasi dan pemeriksaan DNS

Tidak ada perubahan struktur tabel untuk DNS Manager karena tabel zona_dns dan antrean_pekerjaan telah tersedia pada skema lengkap. Pastikan skema inti sudah diterapkan. Setelah deploy, uji akses kepemilikan domain, validasi setiap jenis record, konflik CNAME, token CSRF, transaksi, serta pencatatan antrean pada lingkungan staging. Jangan mengarahkan nameserver produksi ke panel sebelum adaptor DNS dan prosedur pemulihan diuji.


## Integrasi PowerDNS Authoritative dan DNSSEC

### Arsitektur penerapan
- Pengendali DNS menulis catatan ke tabel `zona_dns` dan membuat pekerjaan `terapkan_dns`.
- Pekerja antrean mengambil pekerjaan satu per satu. Kunci MySQL bernama mencegah dua proses pekerja panel berjalan bersamaan.
- Adaptor `AdaptorPowerDns` mengakses API PowerDNS Authoritative melalui HTTPS, memakai header `X-API-Key`, dan mendukung sandi webserver tambahan.
- Zona dibuat sebagai `Native` saat belum tersedia. Daftar nameserver diberikan dari konfigurasi lingkungan.
- RRset dikirim dengan metode PATCH dan tipe perubahan REPLACE atau DELETE. Record lama ikut disimpan pada muatan pekerjaan agar perubahan nama atau jenis membersihkan RRset sebelumnya.
- Record A, AAAA, CNAME, MX, TXT, NS, SRV, dan CAA dikirim dalam kelompok RRset; MX dan SRV menggabungkan prioritas dengan isi record sesuai format DNS.
- Zona dibuat dengan `api_rectify=true` agar PowerDNS dapat melakukan penyesuaian DNSSEC ketika fitur penandatanganan aktif.
- Aktivasi DNSSEC memakai PUT pada zona PowerDNS, kemudian mengambil daftar cryptokeys melalui endpoint koleksi yang tidak mengembalikan private key. Hasil publik mencakup DNSKEY dan DS bila disediakan oleh versi PowerDNS.
- Hasil pekerjaan tersimpan pada kolom `antrean_pekerjaan.hasil`, dan ditampilkan pada tabel antrean halaman DNS.
- Pekerjaan DNS yang tertahan karena adaptor belum dikonfigurasi akan diaktifkan kembali oleh pekerja setelah konfigurasi PowerDNS tersedia. Pekerjaan gagal tidak diulang otomatis.
- Pekerja lain selain DNS tetap ditahan dengan status `memerlukan_adaptor`.

### Konfigurasi PowerDNS
Aktifkan API pada PowerDNS Authoritative dengan konfigurasi dasar berikut. Batasi webserver ke loopback dan batasi ACL ke alamat lokal; jangan membuka port API ke internet.

```ini
webserver=yes
webserver-address=127.0.0.1
webserver-port=8081
webserver-allow-from=127.0.0.1,::1
webserver-password=GANTI_DENGAN_SANDI_KUAT
api=yes
api-key=GANTI_DENGAN_KUNCI_API_ACAK
```

API bawaan PowerDNS pada port 8081 menggunakan HTTP. Karena adaptor panel mewajibkan HTTPS dan verifikasi sertifikat, letakkan proksi TLS lokal di depan API tersebut. Contoh berikut adalah kerangka Nginx; ganti sertifikat dan nama host internal sesuai peladen:

```nginx
server {
    listen 127.0.0.1:8443 ssl;
    server_name pdns-api.internal;
    ssl_certificate /etc/ssl/pdns-api/sertifikat.pem;
    ssl_certificate_key /etc/ssl/pdns-api/kunci.pem;
    location / {
        proxy_pass http://127.0.0.1:8081;
        proxy_set_header Host $host;
        proxy_http_version 1.1;
    }
}
```

Pastikan sertifikat memiliki SAN untuk `pdns-api.internal`, nama tersebut mengarah ke loopback dari host pekerja panel, dan rantai CA dipercaya PHP. Jangan menonaktifkan verifikasi TLS. Bila memakai alamat IP, sertifikat harus memiliki SAN IP yang sama.

Isi `.env` panel:
- `POWERDNS_API_URL=https://pdns-api.internal:8443`
- `POWERDNS_API_KEY` dengan nilai yang sama seperti `api-key` PowerDNS.
- `POWERDNS_WEB_PASSWORD` dengan nilai yang sama seperti `webserver-password` bila sandi webserver diaktifkan.
- `POWERDNS_SERVER_ID=localhost` untuk PowerDNS Authoritative langsung.
- `POWERDNS_NAMESERVERS` dengan minimal dua nama nameserver FQDN dipisahkan koma, misalnya `ns1.domain-anda.tld,ns2.domain-anda.tld`.

Simpan `.env` hanya untuk pengguna sistem aplikasi, jangan commit nilai rahasia, dan batasi hak baca berkas. Nama nameserver pada konfigurasi harus benar-benar terpasang pada delegasi registrar dan memiliki alamat glue yang sesuai bila nameserver berada di bawah domain yang dikelola.

### Pekerja dan pemeriksaan
- Jalankan `php aplikasi/Konsol/periksa_powerdns.php` dari direktori aplikasi untuk menguji koneksi API dan menampilkan identitas server tanpa menampilkan token.
- Jalankan `php aplikasi/Konsol/pekerja_antrean.php` secara berkala melalui pengelola layanan sistem atau cron yang dijalankan pengguna khusus.
- Berikan akses jaringan hanya ke proksi HTTPS lokal dan PowerDNS loopback.
- Uji terlebih dahulu pada zona staging, lalu verifikasi SOA, NS, A/AAAA, MX, TXT, CAA, dan resolusi dari resolver eksternal.
- Untuk DNSSEC, aktifkan setelah delegasi nameserver siap, periksa DNSKEY/DS yang dikembalikan, lalu pasang DS aktif pada registrar. Validasi dari luar dengan resolver yang memvalidasi DNSSEC sebelum menyatakan zona aman.
- Sebelum menonaktifkan DNSSEC, tangani penghapusan DS di registrar sesuai prosedur registrar dan tunggu propagasi parent zone agar klien tidak menerima status bogus.

### Batas operasional
- Adaptor mengirim perubahan ke PowerDNS, tetapi tidak mengubah nameserver registrar, glue record, firewall, atau konfigurasi jaringan.
- Penghapusan RRset DNS menghapus seluruh RRset pada pasangan nama dan jenis tersebut, lalu mengirim ulang data yang masih tersimpan di basis data panel.
- Adaptor tidak melakukan perubahan zona eksternal yang tidak tercatat di tabel panel; gunakan panel sebagai sumber data utama untuk zona yang dikelola.
- Pekerjaan gagal disimpan sebagai `gagal` dan perlu pemeriksaan log serta tindakan operator sebelum pengulangan manual.
- Pengujian koneksi, sertifikat TLS, versi PowerDNS, backend database, nameserver publik, dan propagasi harus dilakukan pada peladen target. Kode yang disimpan di repositori bukan bukti layanan DNS produksi sudah aktif.


## Surel virtual Postfix dan Dovecot

- Akun surel hanya dapat dibuat pada domain aktif yang dimiliki pelanggan yang sedang masuk.
- Kata sandi kotak surat minimal 12 karakter dan disimpan sebagai hash bcrypt; kata sandi asli tidak disimpan dan tidak dapat dibaca kembali dari panel.
- Setiap pembuatan akun menghasilkan pekerjaan `provisi_surel` pada antrean utama.
- Adaptor membuat Maildir `cur`, `new`, dan `tmp` pada akar penyimpanan di luar document root.
- Akun hanya diaktifkan setelah direktori Maildir berhasil disiapkan dan tabel akses diperbarui.
- Tabel `akses_surel` menyimpan hash autentikasi, lokasi Maildir, dan status provisioning.
- Postfix memperoleh domain dan alamat kotak surat melalui peta SQL baca-saja.
- Dovecot memverifikasi kata sandi menggunakan skema BLF-CRYPT dan mengambil lokasi serta kuota dari SQL.
- Nilai kuota bita dipetakan ke `quota_rule` Dovecot; penegakan memerlukan plugin quota aktif.
- Gunakan UID/GID sistem khusus `vmail`, TLS valid, akun SQL baca-saja, serta izin berkas konfigurasi yang ketat.
- Pengiriman SMTP/Submission dan akses IMAP belum dinyatakan aktif sebelum daemon dipasang dan dikonfigurasi.
- SPF, DKIM, DMARC, PTR, reputasi IP, antispam, dan kebijakan relay tetap menjadi konfigurasi operasional terpisah.

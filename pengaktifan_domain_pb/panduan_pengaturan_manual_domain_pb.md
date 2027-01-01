# PANDUAN PENGATURAN MANUAL DOMAIN DAN INFRASTRUKTUR PLANETBINTANG

## Tujuan

Panduan ini menetapkan seluruh pekerjaan manual yang harus dilakukan administrator PlanetBintang untuk menyiapkan dan mengoperasikan domain, DNS, server, jaringan, HTTPS/TLS, keamanan SSH, gerbang situs, pemantauan, pencadangan, serta pengesahan integritas. Sistem kendali dan dokumentasinya dibuat sendiri oleh PB. Tidak diperlukan panel reseller sebagai pusat pengelolaan DNS atau layanan aplikasi.

Panduan ini bukan bukti bahwa layanan telah aktif. Setiap tahapan harus diisi dengan nilai nyata, dikerjakan pada infrastruktur yang dikuasai secara sah, diuji, dan dicatat.

## Batas kewenangan yang tidak dapat dihilangkan

- PB dapat membuat dan mengelola kode, konfigurasi, peladen DNS otoritatif, peladen web, firewall, reverse proxy, sertifikat, pemantauan, dan proses integritas pada infrastruktur yang dikuasai PB.
- Pendaftaran nama domain, pembuktian registran, perpanjangan, penguncian transfer, delegasi nameserver, serta pemasangan DS DNSSEC pada registri memerlukan akun registrar resmi atau akses API resmi dari pemegang hak.
- Jika PB belum memiliki alamat IP publik statis, peladen yang selalu aktif, konektivitas, dan kewenangan mengubah delegasi domain, aktivasi internet publik belum dapat diselesaikan. Kode PB tidak dapat menciptakan alamat IP atau hak registrasi.
- Jangan mengisi data produksi dengan alamat contoh, alamat privat, nama nameserver rekaan, token contoh, atau persetujuan palsu.

## Peta layanan yang dituju

| Nama host | Tujuan layanan | Komponen yang mengendalikan |
|---|---|---|
| planetbintang.io | Situs utama PlanetBintang | DNS PB dan gerbang web untuk situs utama |
| www.planetbintang.io | Nama alternatif situs utama | Alias/redirect pada gerbang web |
| planetbintang.com | Portal √PB dari direktori `/√PB/` | DNS PB dan reverse proxy PB |
| www.planetbintang.com | Nama alternatif portal √PB | Alias/redirect pada gerbang web |
| ns1 dan ns2 | DNS otoritatif primer dan sekunder | Dua peladen DNS PB pada jaringan/lokasi berbeda |

DNS hanya menerjemahkan nama host ke alamat. DNS tidak dapat memilih direktori `/√PB/`. Permintaan untuk planetbintang.com harus diterima oleh reverse proxy yang membaca nama host dan meneruskannya ke layanan asal yang menyajikan direktori tersebut.

## Tahap 1 — persiapan manual dan pencatatan

Buat satu catatan perubahan untuk setiap pelaksanaan. Catatan wajib berisi tanggal dan waktu, nama petugas, alasan, domain, perubahan yang direncanakan, nilai sebelum dan sesudah, bukti persetujuan, hasil pengujian, serta rencana pemulihan.

Sebelum mulai, pastikan:
- akun registrar berada di bawah kendali pemegang hak yang sah;
- autentikasi multifaktor aktif;
- surel pemulihan dan nomor pemulihan dapat diakses organisasi;
- status domain, masa berlaku, dan penguncian transfer telah diperiksa;
- tersedia dua alamat IP publik statis untuk DNS dan alamat layanan web yang telah dialokasikan;
- tersedia dua peladen DNS otoritatif yang tidak bergantung pada satu titik kegagalan;
- tersedia peladen web/reverse proxy, akses administratif, cadangan, dan pemantauan;
- persetujuan perubahan produksi sudah tercatat.

Jangan menaruh kata sandi, kode EPP, token registrar, kunci privat, atau kode pemulihan dalam GitHub, berkas YAML publik, HTML, JavaScript, maupun dokumentasi publik.

## Tahap 2 — pengaturan registrar secara manual

Lakukan melalui akun registrar resmi pemegang domain:
1. Masuk ke akun registrar dengan MFA.
2. Periksa nama registran, status domain, tanggal kedaluwarsa, status transfer lock, dan kontak pemulihan.
3. Pastikan data registran benar dan sesuai dokumen yang sah.
4. Aktifkan penguncian transfer dan notifikasi perubahan bila tersedia.
5. Catat nameserver yang saat ini terpasang sebelum mengubahnya.
6. Setelah nameserver PB siap dan lulus pengujian, masukkan nama ns1 dan ns2 yang telah ditetapkan PB pada pengaturan delegasi.
7. Jangan mengubah DS DNSSEC sebelum zona PB ditandatangani dan DNSKEY telah diverifikasi.
8. Simpan bukti perubahan dan waktu pelaksanaan tanpa menampilkan informasi rahasia.
9. Periksa kembali status delegasi dari resolver publik setelah perubahan.

Jika akses registrar belum dimiliki, hentikan pada tahap ini dan minta pemegang hak melakukan perubahan. Jangan menggunakan akun pihak lain tanpa otorisasi.

## Tahap 3 — pengaturan peladen dan jaringan

Pada setiap peladen PB:
1. Pasang sistem operasi yang masih didukung dan pembaruan keamanan.
2. Atur nama peladen, zona waktu, sinkronisasi waktu, dan resolusi DNS sistem.
3. Tetapkan alamat IP publik statis yang benar-benar dialokasikan oleh penyedia jaringan.
4. Atur firewall dengan kebijakan tolak secara bawaan.
5. Izinkan port DNS 53 TCP/UDP hanya pada peladen DNS.
6. Izinkan port 80 TCP dan 443 TCP pada gerbang web.
7. Batasi SSH ke VPN atau alamat sumber administrator yang disetujui.
8. Pisahkan layanan publik, basis data, dan bidang administrasi.
9. Aktifkan pembaruan keamanan, pencatatan, pemantauan, dan pencadangan.
10. Uji konektivitas masuk dan keluar dari jaringan luar.

Alamat privat seperti 10.0.0.0/8, 172.16.0.0/12, dan 192.168.0.0/16 tidak boleh dipasang sebagai tujuan A/AAAA DNS publik.

## Tahap 4 — pemasangan DNS otoritatif PB

Gunakan dua peladen BIND9 yang dikelola PB. Contoh perintah berikut ditujukan untuk Debian/Ubuntu dan harus disesuaikan dengan sistem operasi serta kebijakan server yang benar-benar dipakai.

```sh
sudo apt update
sudo apt install bind9 bind9-utils dnsutils
sudo systemctl enable --now named
sudo systemctl status named
```

Pada sebagian sistem, nama unit layanan adalah `bind9`, bukan `named`. Periksa unit yang tersedia sebelum menjalankan perintah.

Konfigurasi manual:
1. Tetapkan ns1 sebagai primer dan ns2 sebagai sekunder.
2. Buat zona terpisah untuk `planetbintang.io` dan `planetbintang.com`.
3. Atur SOA, NS, A/AAAA, CAA, dan TXT berdasarkan nilai produksi yang sudah disahkan.
4. Batasi transfer zona hanya untuk alamat peladen sekunder.
5. Gunakan TSIG untuk autentikasi transfer zona.
6. Aktifkan pencatatan query dan perubahan dengan retensi yang sesuai.
7. Siapkan cadangan zona sebelum perubahan.
8. Validasi konfigurasi dan zona sebelum memuat ulang.

Periksa konfigurasi dan zona:
```sh
sudo named-checkconf
sudo named-checkzone planetbintang.io /etc/bind/zona/planetbintang.io.zona
sudo named-checkzone planetbintang.com /etc/bind/zona/planetbintang.com.zona
sudo rndc reload
```

Lokasi berkas zona di atas merupakan rancangan direktori yang harus disamakan dengan konfigurasi BIND9 aktual. Jangan menyalin perintah sebelum memastikan jalur dan nama zona cocok.

Uji jawaban dari setiap peladen:
```sh
dig @ALAMAT_IP_NS1 planetbintang.io SOA
dig @ALAMAT_IP_NS1 planetbintang.io NS
dig @ALAMAT_IP_NS2 planetbintang.io SOA
dig @ALAMAT_IP_NS1 planetbintang.com SOA
dig @ALAMAT_IP_NS2 planetbintang.com SOA
```

Ganti `ALAMAT_IP_NS1` dan `ALAMAT_IP_NS2` dengan alamat publik nyata. Jangan biarkan teks pengganti tersebut masuk ke konfigurasi produksi.

## Tahap 5 — delegasi nameserver dan DNSSEC

Setelah kedua nameserver menjawab konsisten:
1. Ubah delegasi NS di registrar melalui akun resmi.
2. Periksa delegasi dari lebih dari satu resolver publik.
3. Aktifkan penandatanganan DNSSEC pada zona primer.
4. Pastikan DNSKEY dan RRSIG tersedia serta valid.
5. Ambil nilai DS yang sesuai dari zona yang telah ditandatangani.
6. Masukkan DS pada registrar melalui pengaturan DNSSEC resmi.
7. Uji rantai validasi menggunakan resolver yang memvalidasi DNSSEC.
8. Catat prosedur rotasi kunci, masa transisi, dan pemulihan.

Jangan memasang DS yang tidak cocok. DS yang salah dapat membuat domain gagal diakses oleh resolver yang memvalidasi DNSSEC.

## Tahap 6 — pengaturan gerbang web dan reverse proxy

Pasang Nginx atau peladen web setara pada gerbang PB. Buat virtual host terpisah untuk:
- `planetbintang.io` dan `www.planetbintang.io` menuju situs utama;
- `planetbintang.com` dan `www.planetbintang.com` menuju layanan portal √PB.

Untuk domain .com, atur reverse proxy ke layanan asal yang menyajikan isi direktori `/√PB/`. Pastikan layanan asal tersedia, jalur aset benar, Host diteruskan secara benar, dan layanan asal tidak terbuka langsung ke internet jika rancangan mengharuskan seluruh akses melewati gerbang.

Sebelum mengaktifkan konfigurasi:
```sh
sudo nginx -t
sudo systemctl reload nginx
```

Jangan menganggap konfigurasi berhasil hanya karena berkas konfigurasi tersimpan. Periksa respons HTTP dari jaringan luar, jalur halaman, aset, tautan internal, formulir, dan endpoint kesehatan.

## Tahap 7 — penerbitan sertifikat TLS secara manual

Gunakan CA publik tepercaya dan ACME. Untuk Nginx, salah satu pilihan adalah Certbot:
```sh
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d planetbintang.io -d www.planetbintang.io
sudo certbot --nginx -d planetbintang.com -d www.planetbintang.com
sudo certbot renew --dry-run
```

Jalankan hanya setelah DNS publik mengarah ke gerbang yang benar dan port validasi tersedia. Bila memakai DNS-01, buat integrasi API DNS dengan hak minimum dan simpan token pada pengelola rahasia, bukan Git.

Periksa:
```sh
openssl s_client -connect planetbintang.io:443 -servername planetbintang.io
openssl s_client -connect planetbintang.com:443 -servername planetbintang.com
```

Pastikan sertifikat cocok dengan nama host, rantai sertifikat lengkap, masa berlaku sah, pembaruan otomatis berfungsi, dan TLS 1.2/1.3 tersedia. Jangan menyatakan HTTPS aktif sebelum pemeriksaan dari jaringan publik lulus.

## Tahap 8 — SSH dan keamanan administrasi

1. Buat akun administrator per petugas.
2. Gunakan autentikasi kunci publik yang kuat.
3. Uji akses kunci pada sesi kedua sebelum menonaktifkan kata sandi.
4. Batasi akses SSH melalui VPN atau daftar alamat sumber.
5. Nonaktifkan login root langsung jika memungkinkan.
6. Berikan hak istimewa minimum dan catat penggunaan sudo.
7. Rotasi serta cabut kunci ketika petugas tidak lagi berwenang.
8. Jangan menyimpan kunci privat di repositori atau komputer publik.

## Tahap 9 — pengaturan kendali integritas PB

Berkas kendali yang dikelola di repositori:
- `konfigurasi_kendali_mandiri_pb.yaml` — kontrak nilai dan kebijakan.
- `pengendali_integritas_mandiri_pb.mjs` — pemeriksaan dan penerapan zona lokal.
- `register_status_operasional_domain_pb.yaml` — status bukti dan gerbang aktivasi.
- `panduan_integritas_mandiri_pb.md` — prosedur teknis.
- `.github/workflows/integritas_mandiri_pb.yml` — pemeriksaan otomatis.

Atur variabel berikut langsung pada lingkungan aman peladen atau penyimpanan rahasia yang dipakai proses:
- `PB_NS1`, `PB_NS2`: nama nameserver yang telah ditetapkan.
- `PB_DNS_PRIMARY_IP`, `PB_DNS_SECONDARY_IP`: alamat publik nameserver.
- `PB_DOMAIN_IO_IPV4`, `PB_DOMAIN_COM_IPV4`: alamat publik layanan web.
- `PB_APPROVAL_ID`: identitas persetujuan perubahan yang tercatat.
- `PB_DNS_ZONE_DIR`: direktori zona aktual pada peladen DNS.
- `PB_APPLY_DNS`: nilai `1` hanya saat penerapan lokal disetujui.

Jalankan pemeriksaan bawaan dari akar repositori:
```sh
node pengaktifan_domain_pb/pengendali_integritas_mandiri_pb.mjs
```

Mode bawaan adalah pemeriksaan saja. Setelah seluruh data nyata diverifikasi, BIND9 tersedia, cadangan dibuat, persetujuan disahkan, dan proses dijalankan pada peladen DNS PB:
```sh
PB_APPLY_DNS=1 node pengaktifan_domain_pb/pengendali_integritas_mandiri_pb.mjs
```

Penerapan ini hanya mengubah zona lokal pada peladen PB. Proses tersebut tidak mengubah delegasi registrar, tidak memasang DS DNSSEC pada registrar, tidak menciptakan alamat IP, dan tidak menerbitkan sertifikat TLS secara otomatis.

## Tahap 10 — pengujian manual sebelum dinyatakan aktif

Jalankan seluruh pemeriksaan dari jaringan luar:
```sh
dig planetbintang.io A
dig planetbintang.io NS
dig planetbintang.io DS
dig planetbintang.com A
dig planetbintang.com NS
curl -I https://planetbintang.io/
curl -I https://planetbintang.com/
```

Periksa juga:
- halaman utama dan portal √PB menampilkan konten yang benar;
- nama host tidak tertukar;
- tidak ada pengalihan berulang;
- aset CSS, JavaScript, gambar, dan font berhasil dimuat;
- formulir dan fungsi aplikasi bekerja;
- sertifikat cocok dan dipercaya;
- DNSSEC tervalidasi;
- tidak ada rahasia di HTML, JavaScript, log publik, atau artefak;
- cadangan dapat dipulihkan;
- pemantauan mengirim peringatan saat uji kegagalan.

## Tahap 11 — pencatatan dan bukti

Simpan bukti berikut pada dokumentasi internal yang aksesnya dibatasi:
- bukti registran dan konfirmasi registrar;
- catatan delegasi NS dan DS;
- hasil `dig` dari beberapa resolver;
- hasil pemeriksaan zona BIND9;
- hasil pemeriksaan TLS dan HTTPS;
- hasil uji fungsi situs;
- identitas persetujuan dan petugas;
- commit yang memuat konfigurasi;
- hash SHA-256 artefak konfigurasi;
- waktu aktivasi dan rencana pemulihan.

Jangan memublikasikan data pribadi registran, token, kata sandi, kunci privat, atau informasi jaringan internal.

## Tahap 12 — kriteria status

| Status | Syarat |
|---|---|
| DOKUMENTASI | Prosedur dan kebijakan tersedia. |
| PERSIAPAN | Kepemilikan, alamat IP, server, dan akses sedang diverifikasi. |
| KONFIGURASI | Konfigurasi produksi telah diisi dan diterapkan pada sasaran. |
| PENGUJIAN | DNS, DNSSEC, TLS, situs, dan keamanan diuji. |
| AKTIF | Semua gerbang lulus dan bukti nyata tersimpan. |
| GANGGUAN | Layanan yang pernah aktif mengalami kegagalan. |

Status AKTIF hanya boleh diberikan setelah seluruh bukti nyata tersedia. Berkas kode, workflow hijau, zona lokal, atau tangkapan layar saja tidak cukup untuk mengesahkan seluruh domain.

## Daftar kendali pelaksanaan

- [ ] Kepemilikan dan akses registrar diverifikasi.
- [ ] Alamat IP publik nyata ditetapkan.
- [ ] Dua nameserver PB aktif pada jaringan berbeda.
- [ ] Zona .io dan .com lulus validasi.
- [ ] Delegasi NS diubah melalui registrar resmi.
- [ ] DNSSEC dan DS tervalidasi.
- [ ] Gerbang web dan reverse proxy √PB aktif.
- [ ] Sertifikat TLS publik valid dan pembaruan otomatis lulus.
- [ ] SSH dan firewall diamankan.
- [ ] Pengendali integritas PB lulus pemeriksaan.
- [ ] Pengujian dari jaringan luar lulus.
- [ ] Cadangan, pemantauan, dan pemulihan diuji.
- [ ] Persetujuan dan bukti aktivasi disimpan.

---
Dokumen ini dikelola dalam repositori `planetbintang/planetbintang.io`, cabang `io`. Perubahan infrastruktur produksi harus dilakukan oleh administrator berwenang dan dicatat sebagai perubahan tersendiri.

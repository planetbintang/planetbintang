# INTEGRITAS MANDIRI PLANETBINTANG

## Tujuan

Direktori ini menetapkan bidang kendali yang dibuat dan dimiliki PB. Panel reseller atau panel vendor DNS tidak menjadi pusat kendali sistem. PB mengelola konfigurasi, kebijakan, validasi, audit, zona DNS lokal, dan gerbang aktivasi melalui kode serta infrastruktur yang dikuasai sendiri.

## Arsitektur

1. Pengendali integritas PB memeriksa konfigurasi, alamat, nama host, persetujuan, dan hash SHA-256.
2. Peladen DNS otoritatif PB menjalankan BIND9 pada infrastruktur yang dikelola administrator PB.
3. Pengendali membuat berkas zona untuk planetbintang.io dan planetbintang.com secara terpisah.
4. named-checkzone memvalidasi zona sebelum rndc memuat ulang zona lokal.
5. Gerbang web PB mengelola situs utama dan portal √PB.
6. Peladen PB mengelola sertifikat TLS dan kunci privat secara lokal.
7. Riwayat pemeriksaan disimpan sebagai rantai hash SHA-256.

## Variabel lingkungan peladen

Tetapkan variabel berikut pada lingkungan aman peladen PB, bukan pada berkas Git:

- PB_NS1 dan PB_NS2: dua nama nameserver otoritatif.
- PB_DNS_PRIMARY_IP dan PB_DNS_SECONDARY_IP: alamat IPv4 publik kedua nameserver.
- PB_DOMAIN_IO_IPV4: alamat IPv4 publik layanan planetbintang.io.
- PB_DOMAIN_COM_IPV4: alamat IPv4 publik gerbang planetbintang.com.
- PB_APPROVAL_ID: identitas persetujuan perubahan yang tercatat.
- PB_DNS_ZONE_DIR: direktori absolut zona DNS pada peladen.
- PB_APPLY_DNS: tetapkan 1 hanya ketika penerapan lokal memang disetujui.

## Menjalankan pemeriksaan

Dari akar repositori:

```sh
node pengaktifan_domain_pb/pengendali_integritas_mandiri_pb.mjs
```

Mode bawaan hanya memeriksa. Pada peladen DNS PB yang telah disiapkan, dengan BIND9, named-checkzone, rndc, variabel lingkungan yang sah, dan persetujuan perubahan, jalankan:

```sh
PB_APPLY_DNS=1 node pengaktifan_domain_pb/pengendali_integritas_mandiri_pb.mjs
```

Proses menulis zona ke PB_DNS_ZONE_DIR, memvalidasi setiap zona, lalu meminta rndc memuat ulang zona. Pengguna sistem operasi yang menjalankan proses harus memiliki izin terbatas yang diperlukan. Jangan menjalankan proses sebagai root tanpa alasan dan pengendalian akses.

## Aktivasi domain secara menyeluruh

Penerapan zona pada nameserver PB baru mengaktifkan layanan DNS lokal. Delegasi NS pada registrar tetap perlu diarahkan ke nameserver PB melalui akses resmi pemegang domain. DNSSEC memerlukan penandatanganan zona, DNSKEY, DS yang cocok pada registrar, dan pemeriksaan resolver validasi. Situs web memerlukan alamat layanan yang benar, gerbang HTTP, sertifikat TLS yang sah, pembaruan sertifikat, dan uji aplikasi. Bukti registran serta dokumen legal merupakan gerbang terpisah.

Tidak ada panel reseller atau penyedia yang dapat digantikan oleh klaim kode. Infrastruktur fisik, alamat IP publik, konektivitas, dan kewenangan registrasi harus benar-benar tersedia serta berada dalam kendali sah PB.

## Keselamatan dan pemulihan

- Tidak ada nilai IP atau nameserver tebakan.
- Tidak ada perubahan delegasi registrar otomatis.
- Tidak ada kunci privat, token, atau kata sandi di repositori.
- Perubahan zona dicatat dan harus memiliki persetujuan.
- Simpan cadangan zona sebelumnya sebelum penerapan produksi.
- Uji pemulihan dan DNSSEC sebelum menyatakan domain aktif.
- Jangan menandai kepemilikan legal sebagai terverifikasi berdasarkan RDAP saja.

## Keluaran

- hasil_pengesahan_pb/laporan_integritas_mandiri_pb.log
- hasil_pengesahan_pb/laporan_integritas_mandiri_pb.md
- hasil_pengesahan_pb/riwayat_integritas_mandiri_pb.log

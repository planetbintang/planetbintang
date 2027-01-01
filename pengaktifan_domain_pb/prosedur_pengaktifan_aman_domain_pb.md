# PROSEDUR PENGAKTIFAN DOMAIN DAN SISTEM PB SECARA AMAN

## Tujuan dan ruang lingkup

Dokumen ini menetapkan urutan kerja untuk mengaktifkan planetbintang.io dan planetbintang.com dengan kendali PB. Cakupan meliputi registrar, DNS, DNSSEC, peladen, firewall, reverse proxy, TLS, SSH, repositori, pemantauan, pencadangan, dan pemulihan.

Dokumen ini adalah prosedur operasional. Ia tidak mengubah data registrar atau DNS secara otomatis. Setiap tindakan produksi harus dilakukan oleh pemegang akses yang sah, disetujui, diuji, dan dicatat.

## Tahap A — pengamanan kepemilikan domain

1. Verifikasi registran melalui akun registrar dan bukti registrasi yang sah.
2. Pastikan surel pemulihan dan nomor pemulihan berada di bawah kendali organisasi.
3. Aktifkan autentikasi multifaktor, penguncian transfer, pemberitahuan perubahan, dan penguncian registri bila tersedia.
4. Batasi akun registrar kepada petugas yang ditetapkan. Hindari akun bersama.
5. Catat tanggal perpanjangan dan aktifkan pengingat berlapis.
6. Simpan bukti legal di penyimpanan terbatas dan terenkripsi. Jangan mengunggah kata sandi, kode EPP, kode pemulihan, atau token ke Git.

## Tahap B — persiapan infrastruktur

1. Tetapkan pemilik teknis, penanggung jawab insiden, dan pemberi persetujuan.
2. Pastikan peladen memakai sistem operasi yang masih didukung dan pembaruan keamanan terkini.
3. Tetapkan alamat IPv4/IPv6 publik yang benar-benar tersedia dan dikuasai PB.
4. Terapkan firewall dengan kebijakan tolak secara bawaan.
5. Buka hanya port yang dibutuhkan: 53 TCP/UDP untuk DNS otoritatif, 80 TCP untuk pengalihan atau ACME, 443 TCP untuk HTTPS, dan SSH hanya dari VPN atau alamat administrator yang diizinkan.
6. Pisahkan layanan publik dari basis data dan bidang administrasi.
7. Aktifkan sinkronisasi waktu, pencatatan terpusat, pemantauan sumber daya, dan pencadangan.

## Tahap C — DNS dan DNSSEC

1. Siapkan minimal dua nameserver otoritatif pada lokasi atau jaringan kegagalan berbeda.
2. Batasi transfer zona hanya kepada server sekunder yang sah.
3. Siapkan zona terpisah untuk planetbintang.io dan planetbintang.com.
4. Masukkan SOA, NS, A/AAAA, CAA, dan TXT sesuai kebutuhan. Tambahkan MX, SPF, DKIM, dan DMARC hanya jika layanan surel benar-benar disediakan.
5. Uji resolusi langsung ke setiap nameserver sebelum mengubah delegasi.
6. Aktifkan DNSSEC setelah prosedur penandatanganan, rotasi kunci, pencadangan, dan pemulihan diuji.
7. Pasang DS pada registrar hanya setelah DNSKEY dan tanda tangan zona tervalidasi.
8. Periksa hasil dari beberapa resolver publik dan pastikan tidak terjadi kegagalan validasi.
9. Catat nilai lama dan siapkan cara mengembalikan delegasi jika perubahan gagal.

Jangan memakai alamat privat seperti 192.168.x.x, 10.x.x.x, atau 172.16.0.0/12 sebagai tujuan DNS publik.

## Tahap D — pemetaan domain dan gerbang web

- planetbintang.io diarahkan ke layanan situs utama yang telah diverifikasi.
- planetbintang.com dimaksudkan untuk menyajikan konten direktori /√PB/ melalui reverse proxy PB.
- DNS tidak dapat menunjuk ke direktori. Gerbang reverse proxy harus menerima permintaan untuk nama host .com dan meneruskannya ke layanan asal yang benar.
- Layanan asal harus membatasi akses langsung bila seluruh trafik memang harus melewati gerbang PB.
- Pertahankan Host publik dan atur header proxy tepercaya secara eksplisit. Jangan mempercayai header X-Forwarded-* dari klien internet secara langsung.
- Uji jalur akar, jalur aset, tautan internal, pengalihan, formulir, kuki, dan endpoint aplikasi.

Jika layanan asal belum tersedia atau alamatnya belum diverifikasi, jangan mengaktifkan rute produksi.

## Tahap E — TLS, HTTPS, dan header keamanan

1. Gunakan ACME dengan CA publik tepercaya.
2. Pilih HTTP-01 atau DNS-01 sesuai arsitektur. Token DNS harus memiliki hak minimum dan disimpan di pengelola rahasia.
3. Pastikan sertifikat mencakup setiap nama host yang benar-benar dilayani.
4. Utamakan TLS 1.3 dan tetap sediakan TLS 1.2 bila kompatibilitas membutuhkannya.
5. Nonaktifkan SSL, TLS lama, sandi lemah, dan protokol usang.
6. Uji pembaruan otomatis sertifikat sebelum produksi.
7. Terapkan X-Content-Type-Options, Referrer-Policy, Permissions-Policy, dan Content-Security-Policy secara bertahap.
8. Mulai CSP dalam mode laporan, perbaiki sumber yang sah, lalu terapkan kebijakan penegakan.
9. Aktifkan HSTS setelah HTTPS stabil. Sertakan subdomain hanya jika seluruh subdomain siap HTTPS. Jangan mendaftarkan preload sebelum audit menyeluruh.
10. Gunakan kuki Secure, HttpOnly, dan SameSite yang sesuai; terapkan perlindungan CSRF untuk tindakan yang mengubah data.

## Tahap F — pengamanan SSH dan administrasi

1. Gunakan kunci publik yang kuat dan dikelola per administrator.
2. Nonaktifkan autentikasi kata sandi setelah akses kunci diuji.
3. Nonaktifkan login root langsung dan gunakan eskalasi hak istimewa yang tercatat.
4. Batasi SSH melalui VPN atau daftar alamat sumber yang disetujui.
5. Rotasi dan cabut kunci ketika petugas berubah atau kunci dicurigai bocor.
6. Catat aktivitas administratif dan tinjau secara berkala.
7. Jangan pernah memasukkan kunci privat ke repositori atau berkas frontend.

## Tahap G — integrasi repositori PlanetBintang

1. Setiap layanan mengajukan deklarasi hostname, pemilik, repositori, lingkungan, tujuan layanan, pemeriksaan kesehatan, dan kebutuhan TLS.
2. Pusat kendali PB memeriksa kepemilikan, duplikasi nama, kebutuhan akses, dan keamanan.
3. Perubahan diuji di lingkungan uji sebelum dipromosikan.
4. Hanya pipeline dan petugas yang disetujui yang boleh menerapkan DNS atau gerbang produksi.
5. Gunakan token dengan hak minimum dan cakupan zona terbatas.
6. Jangan menaruh rahasia pada kode, berkas HTML, JavaScript peramban, log, atau dokumentasi publik.
7. Simpan bukti commit, persetujuan, hasil uji, dan hasil penerapan.

Inventaris 87 repositori yang dapat diakses bukan bukti bahwa seluruh isi 87 repositori telah diaudit. Setiap integrasi tetap berstatus menunggu sampai sumber dan layanan terkait diperiksa.

## Tahap H — pengujian sebelum aktivasi

- [ ] Registran dan kendali registrar telah diverifikasi.
- [ ] MFA, transfer lock, dan pemberitahuan perubahan aktif.
- [ ] Nameserver primer dan sekunder menjawab konsisten.
- [ ] Delegasi NS dan DNSSEC valid.
- [ ] A/AAAA mengarah ke alamat publik yang benar.
- [ ] CAA membatasi penerbit sertifikat sesuai keputusan PB.
- [ ] Sertifikat tepercaya cocok dengan seluruh nama host.
- [ ] TLS 1.2/1.3, pengalihan HTTPS, dan pembaruan ACME lulus.
- [ ] Reverse proxy .com menyajikan direktori √PB dengan benar.
- [ ] Akses langsung ke layanan asal dibatasi sesuai rancangan.
- [ ] Tidak ada rahasia dalam repositori atau artefak publik.
- [ ] Pemindaian kerentanan tidak memiliki temuan kritis yang belum ditangani.
- [ ] Cadangan dapat dipulihkan.
- [ ] Pemantauan dan peringatan berfungsi.
- [ ] Persetujuan pemilik dan catatan perubahan tersedia.

## Tahap I — pemantauan dan pemulihan

Pantau masa berlaku domain, perubahan registrar, delegasi NS, DNSSEC, ketersediaan HTTPS, kecocokan sertifikat, galat layanan, perubahan konfigurasi, percobaan masuk, dan penggunaan sumber daya.

Jika terjadi insiden:
1. Batasi dampak dan hentikan perubahan lanjutan.
2. Cabut token, sesi, atau kunci yang dicurigai.
3. Pulihkan konfigurasi dari cadangan terverifikasi.
4. Validasi DNS, DNSSEC, TLS, dan layanan.
5. Periksa log untuk menentukan cakupan insiden.
6. Dokumentasikan akar masalah dan tindakan pencegahan.

## Kriteria status domain

- **DOKUMENTASI:** kebijakan dan prosedur tersedia.
- **PERSIAPAN:** bukti kepemilikan dan infrastruktur sedang diverifikasi.
- **KONFIGURASI:** nilai produksi telah disahkan dan diterapkan pada lingkungan sasaran.
- **PENGUJIAN:** seluruh pemeriksaan teknis sedang dijalankan.
- **AKTIF:** seluruh gerbang aktivasi lulus dan bukti penerapan disimpan.
- **GANGGUAN:** layanan aktif mengalami kegagalan atau insiden yang belum dipulihkan.

Status domain saat dokumen ini ditambahkan tetap belum diverifikasi pada sisi registran, DNS, server, dan TLS. Jangan mengubah status menjadi AKTIF hanya berdasarkan keberadaan dokumen.


## Tahap J — kendali dan aktivasi mandiri PB

Pusat kendali konfigurasi dan integritas berada di repositori PB. Implementasi kendali mandiri terdiri dari:

- `konfigurasi_kendali_mandiri_pb.yaml`: kontrak konfigurasi infrastruktur PB.
- `pengendali_integritas_mandiri_pb.mjs`: validasi konfigurasi, REGEX, IPv4 publik, persetujuan, SHA-256, pembuatan zona DNS, pemeriksaan zona, dan pemuatan ulang lokal.
- `panduan_integritas_mandiri_pb.md`: tata cara persiapan peladen dan aktivasi.
- `.github/workflows/integritas_mandiri_pb.yml`: pemeriksaan otomatis repositori.

PB dapat mengelola DNS otoritatif sendiri menggunakan peladen BIND9 yang dipasang dan diamankan pada infrastruktur yang dikuasai PB. Nama nameserver dan alamat IP wajib merupakan nilai nyata yang sudah dialokasikan. Minimal dua nameserver harus tersedia pada jaringan atau lokasi kegagalan berbeda.

Pemeriksaan bawaan tidak mengubah DNS. Penerapan zona lokal hanya berjalan ketika administrator yang berwenang menjalankan pengendali pada peladen DNS PB dengan variabel lingkungan yang lengkap, ID persetujuan yang sah, direktori zona yang benar, serta `PB_APPLY_DNS=1`. Pengendali memvalidasi zona memakai `named-checkzone` dan memuat ulang zona melalui `rndc`.

Penerapan lokal tidak otomatis mengubah delegasi NS atau DS pada registrar. Delegasi memerlukan akses resmi pemegang domain. DNSSEC harus diaktifkan melalui penandatanganan zona dan pencocokan DNSKEY/DS. TLS memerlukan penerbitan sertifikat yang sah dan pengujian dari jaringan publik.

**Larangan:** jangan mengisi alamat IP, nameserver, atau ID persetujuan dengan data rekaan. Jangan menyatakan domain aktif hanya karena berkas zona berhasil dibuat. Jangan menaruh rahasia pada Git atau kode peramban.

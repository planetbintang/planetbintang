# DAFTAR PERIKSA KEPEMILIKAN DAN AKTIVASI DOMAIN PB

## Kepemilikan legal dan akun registrar
- [ ] Periksa bukti registrasi planetbintang.io.
- [ ] Periksa bukti registrasi planetbintang.com.
- [ ] Cocokkan nama registrant dengan dokumen legal yang sah.
- [ ] Catat registrar, tanggal pendaftaran, dan tanggal kedaluwarsa.
- [ ] Aktifkan autentikasi multifaktor dan penguncian transfer.
- [ ] Simpan bukti lengkap pada penyimpanan terbatas dan terenkripsi.
- [ ] Jangan menyimpan kata sandi, kode EPP, token, atau kode pemulihan di Git.

## Hak kendali PB
- [ ] Tetapkan pemegang hak legal.
- [ ] Tetapkan pemegang akun registrar.
- [ ] Tetapkan pengendali teknis PB.
- [ ] Tetapkan pemilik layanan/repositori.
- [ ] Dokumentasikan surat kuasa atau persetujuan jika fungsi dipegang pihak berbeda.

## Pemetaan layanan
- [x] planetbintang.io bersumber dari akar repositori planetbintang/planetbintang.io.
- [x] planetbintang.com bersumber dari direktori planetbintang/planetbintang.io/√PB/.
- [x] Tentukan reverse proxy sebagai gerbang .com karena DNS tidak menunjuk ke jalur direktori.
- [ ] Sediakan peladen gerbang PB yang dapat dijangkau dari internet.

## DNS, server, dan TLS
- [ ] Tetapkan alamat IP publik dan nameserver otoritatif.
- [ ] Delegasikan nameserver melalui registrar/registri.
- [ ] Terbitkan SOA, NS, A/AAAA, CAA, TXT, dan catatan layanan yang diperlukan.
- [ ] Aktifkan DNSSEC bila tersedia dan validasi rantainya.
- [ ] Pasang reverse proxy .com dan uji sumber konten √PB.
- [ ] Terbitkan sertifikat TLS melalui ACME dan CA publik tepercaya.
- [ ] Uji HTTPS, pengalihan, pembaruan sertifikat, dan pemantauan.

## Audit seluruh repositori
- [x] Inventaris awal 87 repositori tersedia.
- [ ] Audit seluruh berkas relevan setiap repositori.
- [ ] Petakan domain, DNS, server, API, basis data, sertifikat, SSH, dan penerapan.
- [ ] Perbaiki penyimpanan kunci privat pada sistem panel hosting.
- [ ] Hapus kredensial awal yang tidak aman sebelum produksi.
- [ ] Pisahkan konfigurasi lokal dari konfigurasi publik.
- [ ] Sahkan semua hostname melalui pusat kendali PB.

## Pengesahan
Domain hanya berstatus AKTIF setelah bukti legal, kendali registrar, DNS, server, perutean, sertifikat TLS, HTTPS, pemantauan, dan audit dibuktikan. Dokumen ini bukan bukti registrasi atau pemindahan kepemilikan domain.

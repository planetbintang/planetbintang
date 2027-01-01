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


## Pengamanan kuat dan pemeriksaan sebelum produksi
- [ ] MFA registrar aktif dan transfer lock domain aktif.
- [ ] Akun registrar dan akun administrator memakai akses individual.
- [ ] Minimal dua nameserver otoritatif tersedia pada lokasi/jaringan berbeda.
- [ ] Transfer zona dibatasi dan DNSSEC diuji sampai validasi DS/DNSKEY.
- [ ] CAA membatasi penerbit sertifikat sesuai CA yang dipilih.
- [ ] Firewall memakai kebijakan tolak secara bawaan dan hanya membuka port layanan.
- [ ] SSH memakai kunci publik, tanpa login root langsung, dan dibatasi melalui VPN/alamat sumber.
- [ ] TLS 1.2/1.3 diuji, sertifikat cocok untuk seluruh nama host, dan pembaruan ACME berhasil.
- [ ] Header keamanan, CSP, kuki aman, CSRF, dan pembatasan laju diuji sesuai aplikasi.
- [ ] Token DNS, token GitHub, dan kunci privat berada di pengelola rahasia; tidak ada rahasia di Git, frontend, atau log.
- [ ] Reverse proxy .com diuji dan layanan asal dibatasi sesuai rancangan.
- [ ] Log terpusat, peringatan, pencadangan terenkripsi, dan uji pemulihan tersedia.
- [ ] Pemindaian keamanan tidak memiliki temuan kritis terbuka.
- [ ] Persetujuan perubahan produksi dan bukti hasil pengujian disimpan.

## Rujukan konfigurasi keamanan
- `konfigurasi_keamanan_domain_pb.yaml`
- `prosedur_pengaktifan_aman_domain_pb.md`
- `standar_pemeriksaan_keamanan_domain_pb.md`

Status tetap BELUM AKTIF sampai seluruh gerbang pengaktifan dan bukti teknis diverifikasi.

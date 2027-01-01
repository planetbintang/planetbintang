# PROSEDUR PEMBUKTIAN DAN PENGELOLAAN KEPEMILIKAN DOMAIN PB

## Tujuan
Menetapkan tata cara pencatatan dan pembuktian hak registrasi, kendali teknis, serta pengoperasian planetbintang.io dan planetbintang.com.

## Urutan pengesahan
1. Dapatkan konfirmasi domain langsung dari akun registrar atau surat resmi registrar.
2. Cocokkan nama registran dengan identitas perseorangan atau badan hukum yang sah.
3. Cocokkan tanggal pendaftaran, tanggal kedaluwarsa, dan bukti pembayaran.
4. Pastikan akses pemulihan akun, autentikasi multifaktor, dan penguncian transfer dikuasai pihak yang berhak.
5. Bila nama registran tidak sama dengan entitas PB yang dituju, lakukan perubahan registran atau transfer melalui prosedur registrar yang sah.
6. Simpan bukti lengkap di penyimpanan privat PB. Repositori publik hanya menyimpan status, tanggal pemeriksaan, dan hash bukti.
7. Lakukan verifikasi DNS, server, reverse proxy, TLS, dan HTTPS secara terpisah.
8. Catat hasil pemeriksaan, pemeriksa, waktu, sumber, dan tindakan pemulihan.

## Aturan dua domain
- planetbintang.io: situs utama dari akar repositori planetbintang/planetbintang.io cabang io.
- planetbintang.com: portal √PB dari direktori planetbintang/planetbintang.io/√PB/ melalui reverse proxy PB.
- DNS tidak dapat menunjuk ke jalur direktori; domain .com harus dilayani oleh gerbang reverse proxy atau hosting yang terpisah.
- Satu berkas CNAME GitHub Pages tidak dapat menetapkan dua domain akar untuk satu situs publikasi.

## Pengelolaan sistem lintas repositori
- Setiap sistem PB mengajukan kebutuhan hostname, layanan, lingkungan, kontak penanggung jawab, dan pemeriksaan kesehatan.
- Pusat PB memvalidasi konflik nama, target layanan, TLS, dan kebijakan keamanan sebelum menerbitkan perubahan.
- Repositori tidak menyimpan token registrar, token DNS, kata sandi, kunci SSH, atau kunci privat TLS.
- Konfigurasi DNS lokal dan alamat privat hanya untuk lingkungan internal.
- Sistem yang hanya memiliki antarmuka atau skema basis data belum boleh dianggap sebagai DNS atau hosting produksi.

## Ketentuan status
- BELUM DIVERIFIKASI: bukti sumber belum diperiksa.
- TERVERIFIKASI: bukti registrasi dan kendali telah cocok.
- SIAP DNS: delegasi dan catatan DNS telah lulus pemeriksaan eksternal.
- SIAP LAYANAN: server, rute, dan gerbang telah diuji.
- HTTPS AKTIF: sertifikat publik valid dan uji HTTPS lulus.
- AKTIF: seluruh syarat registrasi, DNS, layanan, TLS, pemantauan, dan pemulihan terpenuhi.

Pembuatan dokumen, kode, atau konfigurasi tidak mengubah status hukum kepemilikan dan tidak mengaktifkan domain secara otomatis.

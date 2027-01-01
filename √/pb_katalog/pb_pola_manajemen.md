# √ Pola Manajemen Repositori planetbintang

## Tujuan
Dokumen ini menetapkan pola kendali terpusat untuk repositori yang dapat diakses secara sah.

## Pusat kendali
- Repositori acuan: planetbintang/PB_INTI_CIPTAAN.
- Cabang acuan yang diperiksa: io.
- Simbol kendali: √.
- Awalan perintah lokal: pb_.
- Bahasa antarmuka dan dokumentasi: Indonesia.
- Tema antarmuka: putih dan biru.

## Struktur modul
- pb_pusat_kendali: manifest, kebijakan, dan katalog.
- pb_terminal: antarmuka perintah lokal.
- pb_manajemen: pengelolaan repositori dan cabang.
- pb_integrasi: pemetaan hubungan antar repositori.
- pb_keamanan: autentikasi dan hak akses.
- pb_filemanager: direktori dan berkas.
- pb_penerbitan: konfigurasi penerbitan situs.
- pb_katalog: dokumentasi dan inventaris.

## Siklus pengelolaan
1. Temukan repositori yang dapat diakses.
2. Catat nama, pemilik, visibilitas, cabang utama, dan alamat.
3. Petakan struktur sebelum perubahan.
4. Periksa berkas yang sudah ada dan ketergantungannya.
5. Terapkan perubahan tambahan pada cabang yang tepat.
6. Tinjau perbedaan dan hasil pemeriksaan.
7. Catat komit dan status integrasi.
8. Verifikasi hasil pada repositori tujuan.

## Aturan keselamatan
- Jangan menghapus berkas atau direktori lama secara otomatis.
- Jangan mengganti nama massal tanpa peta ketergantungan dan persetujuan.
- Jangan menimpa berkas yang sudah ada tanpa membaca SHA terkini.
- Jangan menyimpan token, kata sandi, atau kunci privat di repositori.
- Gunakan izin minimum dan autentikasi resmi pemilik.
- Periksa perubahan sebelum commit dan push.
- Jangan menganggap akses satu repositori berarti akses semua repositori.
- Jangan mengklaim sinkronisasi berjalan di latar belakang.
- Jangan mengaktifkan GitHub Actions, workflow, atau Copilot melalui pola ini.

## Batas fungsi
GitHub Pages hanya menyajikan aset statis. PHP, basis data, proses latar, dan shell server memerlukan peladen yang mendukungnya. Skrip terminal yang disediakan bekerja pada salinan Git lokal dan tidak mengubah GitHub secara langsung.

## Perintah
- pb_bantuan
- pb_status
- pb_repositori_info
- pb_repositori_daftar
- pb_cabang_daftar
- pb_riwayat
- pb_perubahan
- pb_periksa
- pb_sinkronisasi_info
- pb_laporan

## Tahap integrasi lanjutan
Inventarisasi seluruh repositori melalui koneksi GitHub, lalu tambahkan satu catatan per repositori. Integrasi massal hanya dilakukan setelah setiap repositori diperiksa dan aksesnya dikonfirmasi. Perubahan harus bersifat tambahan, terukur, dan dapat ditinjau.

## Catatan penerapan
Dokumen dan modul ini adalah fondasi pusat. Penerapan tidak otomatis mengubah repositori lain, pengaturan Pages, DNS, atau layanan peladen.

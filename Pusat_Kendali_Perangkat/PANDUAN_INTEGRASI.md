# Pusat Kendali Perangkat √OS PLANETBINTANG

## Ruang lingkup
Direktori ini menambahkan satu antarmuka kendali untuk lima sistem: Situs Web, Peramban Web, Server Virtual, Peluncur Aplikasi, dan Terminal Perintah. Penambahan tidak menghapus atau mengganti berkas lama.

## Berkas
- `index.html`: struktur antarmuka dan halaman tiap sistem.
- `gaya.css`: tata letak responsif, tema putih biru, dan tema gelap.
- `kendali.js`: navigasi, penyimpanan rancangan lokal, pratinjau, pemeriksaan kesiapan, dan terminal lokal terbatas.
- `indeks.aeea`: identitas direktori pada tata bahasa PBKI.

## Status implementasi
Antarmuka sisi klien telah dibuat. Fungsi yang menyentuh infrastruktur belum aktif karena belum ada kontrak API, kredensial layanan, dan backend terisolasi yang terhubung. Status tersebut ditampilkan secara eksplisit pada antarmuka.

## Kontrak backend yang diperlukan
1. Identitas: autentikasi, sesi, peran, dan izin minimum.
2. Situs: penyimpanan proyek, validasi, pratinjau terisolasi, dan penerbitan.
3. Peramban: layanan sesi terisolasi, kebijakan navigasi, dan pengelolaan unduhan.
4. VPS: adaptor penyedia, inventaris, metrik, operasi dengan persetujuan, dan audit.
5. Peluncur: katalog aplikasi tepercaya, status proses, dan izin peluncuran.
6. Shell: pekerja terisolasi, daftar perintah yang diizinkan, batas sumber daya, pencatatan audit, dan persetujuan tindakan administratif.
7. Penyimpanan: basis data, pencadangan, pemulihan, dan pengelolaan rahasia di sisi server.

## Keamanan
Jangan menaruh token, kata sandi, kunci privat, atau kredensial penyedia pada berkas antarmuka atau penyimpanan peramban. Jangan menghubungkan terminal ke shell host tanpa isolasi proses, otorisasi, pembatasan sumber daya, dan audit.

## Penerapan
Buka `Pusat_Kendali_Perangkat/index.html` melalui server statis atau integrasikan jalur direktori ini ke rute situs yang sudah ada. Penerbitan produksi harus mengikuti pengaturan hosting yang saat ini berlaku. Tidak ada alur GitHub Actions yang dibuat.

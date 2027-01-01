# √ LAYANAN AWAN planetbintang

## Penetapan identitas
planetbintang adalah identitas produk, pengelola, dan bidang layanan awan.
Pusat kendali tertinggi tetap berada pada sistem √ di repositori pb_.
Penyedia infrastruktur luar hanya menjadi pemasok mesin, jaringan, dan penyimpanan.
Nama produk layanan: PB Awan.
Skema logis internal: pb://.
Alamat publik wajib memakai HTTPS setelah domain dan TLS tersedia.

## Tujuan layanan
PB Awan dirancang sebagai layanan awan terpadu untuk seluruh repositori planetbintang.
Layanan mengelola aplikasi, situs, berkas, basis data, ruang penyimpanan, dan mesin komputasi.
Setiap repositori terhubung melalui identitas repositori, cabang, dan pemetaan direktori.
Tidak ada repositori yang dihapus atau ditimpa sebagai bagian dari pendaftaran.
Perubahan pada repositori harus melalui pemeriksaan, cadangan, dan persetujuan pemilik.

## Susunan pusat √
1. Pusat identitas: autentikasi pemilik melalui GitHub OAuth.
2. Pusat kendali: katalog layanan, kebijakan akses, dan status sumber daya.
3. Gerbang API: satu pintu HTTPS untuk seluruh modul PB.
4. Pengelola komputasi: adapter untuk mesin virtual atau container.
5. Pengelola penyimpanan: adapter penyimpanan objek dan volume.
6. Pengelola basis data: PostgreSQL dan layanan data terkelola.
7. Pengelola situs: penerbitan situs statis dan aplikasi web.
8. Pengelola repositori: inventaris dan sinkronisasi metadata GitHub.
9. Pengawasan: log, metrik, pemeriksaan kesehatan, dan pemberitahuan.
10. Pemulihan: cadangan terenkripsi dan prosedur pemulihan.

## Prinsip penyedia infrastruktur
PB Awan tidak bergantung pada satu merek penyedia.
Setiap penyedia ditempatkan di belakang adapter yang memiliki kontrak seragam.
DigitalOcean dapat menjadi penyedia awal setelah akun dihubungkan dan sumber daya dibuat.
Penyedia lain dapat ditambahkan tanpa mengubah identitas PB Awan.
Kredensial penyedia disimpan sebagai rahasia lingkungan atau pengelola rahasia.
Kredensial tidak boleh disimpan pada HTML, JavaScript browser, atau repositori publik.

## Tahapan penerapan
### Tahap 1 — fondasi
Gunakan API dan autentikasi yang telah tersedia pada pb_peladen_mandiri.
Tambahkan katalog layanan, status penyedia, dan kontrak adapter.
### Tahap 2 — infrastruktur
Hubungkan akun penyedia cloud dan buat mesin komputasi, jaringan, serta basis data.
Tetapkan batas biaya, wilayah, ukuran mesin, dan kebijakan cadangan.
### Tahap 3 — penyimpanan dan hosting
Hubungkan penyimpanan objek kompatibel S3 dan volume persisten.
Bangun penerbitan situs dan aplikasi dengan domain HTTPS.
### Tahap 4 — integrasi repositori
Daftarkan repositori satu per satu ke katalog pusat.
Petakan direktori tanpa menghapus berkas sumber.
### Tahap 5 — operasi
Aktifkan pemantauan, audit, pencadangan, pemulihan, dan pembatasan penggunaan.

## Keamanan
Semua operasi pengelolaan memerlukan sesi pemilik yang sah.
Gunakan prinsip hak minimum untuk token dan akun penyedia.
Pisahkan rahasia produksi dari konfigurasi contoh.
Gunakan TLS untuk semua lalu lintas publik.
Catat tindakan administratif tanpa mencatat kata sandi atau token mentah.
Sediakan batas penggunaan dan perlindungan biaya untuk mencegah sumber daya tak terkendali.

## Batas status saat ini
Paket kode peladen mandiri telah berada di repositori pusat.
Dokumen dan katalog PB Awan ini merupakan rancangan integrasi pada tingkat kode.
Belum ada mesin cloud yang dibuat, belum ada DNS atau sertifikat TLS, dan belum ada endpoint publik PB Awan.
Akun penyedia cloud harus dihubungkan dan pemilik harus menyetujui ukuran mesin serta batas biaya.
Jangan menampilkan layanan sebagai aktif sebelum pemeriksaan kesehatan dari endpoint publik berhasil.

## Perintah terminal
- pb_awan_status
- pb_awan_pasang
- pb_awan_cadangkan
- pb_awan_pulihkan
- pb_awan_log
- pb_awan_hentikan

Perintah di atas adalah nama perintah rancangan; implementasi dan izin operasinya harus diselesaikan sebelum digunakan.

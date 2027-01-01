# Integrasi Komponen ALL PLUGIN — PLANETBINTANG

Versi sumber plugin: 0.3.0.

## Komponen yang dipetakan
1. Ruang Kerja AI: percakapan, riwayat, status proses, dan hasil.
2. Pemetaan Fungsi: inventaris, skema, klasifikasi, dependensi, dan validasi.
3. Katalog Konektor: pencarian penyedia, status, dan cakupan izin.
4. Orkestrator Runtime: pemecahan tugas, perutean, persetujuan, eksekusi, dan verifikasi.
5. Pengembangan Integrasi: repositori, rancangan API, adaptor, dan pengujian.
6. Penyimpanan Terpadu: metadata, preferensi, referensi koneksi, data kerja, dan audit.
7. Analitik dan Pemantauan: metrik pemanggilan, kegagalan, waktu respons, penyimpanan, dan antrean izin.
8. Pengelola Plugin: inventaris, konfigurasi, hak akses, dan audit.

## Berkas
- registri_fungsi.json: komponen dan kemampuan konseptual dari plugin.
- kontrak_runtime.json: kontrak API yang harus diterapkan backend.
- adaptor_runtime.js: pengaturan endpoint, pemeriksaan status, pembacaan kemampuan, dan pengiriman instruksi ke runtime.
- skema_basis_data.sql: rancangan tabel PostgreSQL.
- peta_fungsi.json: peta penyedia dan batas integrasi.
- pengendali.js: interaksi antarmuka dan perencanaan lokal.

## Aktivasi
1. Siapkan layanan backend terpisah dari GitHub Pages.
2. Terapkan endpoint yang didefinisikan pada kontrak_runtime.json.
3. Hubungkan API model AI dan konektor penyedia menggunakan OAuth/API resmi.
4. Simpan rahasia hanya pada pengelola rahasia sisi server.
5. Terapkan autentikasi pengguna, isolasi data, pembatasan laju, audit, dan persetujuan tindakan.
6. Terapkan skema_basis_data.sql setelah tinjauan, pencadangan, dan kebijakan akses.
7. Buka Pengaturan runtime pada antarmuka, isi alamat dasar adaptor, lalu uji status.
8. Pastikan /api/kemampuan hanya menampilkan fungsi yang benar-benar terhubung dan dapat dipanggil.

## Status integrasi yang benar
Tersedia tidak sama dengan terpasang. Terpasang tidak sama dengan terhubung. Terhubung tidak sama dengan berhasil dipanggil. Hanya hasil pemanggilan yang diverifikasi boleh diberi status aktif/berhasil.

## Batas
Plugin ChatGPT mengatur alat yang tersedia di sesi ChatGPT. Halaman web mandiri tidak dapat mengakses alat internal ChatGPT secara langsung. Setiap konektor untuk situs harus mempunyai adaptor peladen dan otorisasi tersendiri. Berkas ini tidak membuat koneksi eksternal atau menyimpan kredensial. GitHub Pages hanya menyajikan berkas statis, sehingga backend harus ditempatkan pada runtime server yang terpisah.

## Keamanan dan operasi
- Hak akses minimum untuk setiap konektor.
- Validasi skema masukan dan keluaran.
- Persetujuan untuk hapus, publikasi, kirim, dan perubahan penting.
- Batas waktu, percobaan ulang idempoten, dan penanganan galat.
- Log tanpa rahasia dan retensi yang jelas.
- Jangan mengubah repositori selain planetbintang/planetbintang.com.
- Jangan membuat GitHub Actions tanpa instruksi khusus.


## Inventaris menyeluruh sesi GPT
- inventaris_alat_gpt.json memuat seluruh 23 kelompok penyedia dan 265 alat yang terpapar pada sesi inventaris.
- katalog_keterampilan_gpt.json memuat 141 keterampilan beserta deskripsi dan URI asal.
- peta_penyedia_gpt.json merangkum penyedia, jumlah alat, kelompok keterampilan, dan batas integrasi.
- Antarmuka menyediakan tab penyedia dan alat, keterampilan GPT, serta komponen inti. Gunakan pencarian untuk menyaring daftar.
- Angka inventaris hanya mencerminkan kemampuan yang terpapar pada sesi saat berkas dibuat. Daftar direktori global dan koneksi akun lain tidak dapat disimpulkan dari daftar ini.

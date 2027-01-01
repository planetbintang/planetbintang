# Standar Bahasa Indonesia PlanetBintang

Status: standar utama untuk seluruh repositori milik planetbintang.
Pusat kebijakan: planetbintang/.L
Cabang kerja pusat: io

## Tujuan
Seluruh penulisan baru dan pemeliharaan konten menggunakan Bahasa Indonesia yang baku, jelas, konsisten, dan mudah dipahami.

## Cakupan
- Teks antarmuka, menu, tombol, judul, label, pemberitahuan, pesan kesalahan, dan petunjuk.
- Komentar kode, dokumentasi, README, panduan pengembang, contoh, dan catatan perubahan.
- Nama folder dan berkas baru.
- Nama variabel, fungsi, kelas, dan pengenal internal baru apabila tidak menjadi bagian dari kontrak teknis atau antarmuka eksternal.
- Teks konfigurasi dan metadata yang memang ditujukan untuk dibaca manusia.

## Aturan penamaan
- Gunakan kata Bahasa Indonesia yang singkat, jelas, dan konsisten.
- Gunakan huruf kecil untuk nama folder dan berkas jika ekosistem proyek mengizinkan.
- Gunakan tanda hubung atau garis bawah secara konsisten sesuai aturan proyek.
- Jangan mengubah nama ekstensi berkas yang ditetapkan oleh bahasa, alat, atau platform.
- Jangan membuat dua nama yang bertabrakan pada sistem berkas yang peka huruf besar-kecil maupun yang tidak peka huruf besar-kecil.

## Pemisah kata
- Jangan gunakan simbol garis miring terbalik (\\) sebagai pemisah kata dalam teks, judul, label, dokumentasi, atau nama baru.
- Gunakan garis bawah (_) untuk menggabungkan kata pada nama folder dan berkas apabila diperlukan.
- Pada teks biasa, hapus garis miring terbalik yang hanya dipakai sebagai pemisah kata dan rapikan jarak antarkata.
- Jangan menghapus garis miring terbalik yang merupakan sintaks wajib, karakter pelolos, ekspresi reguler, jalur Windows, atau bagian dari data teknis.
- Setiap perbaikan harus mempertahankan makna, isi, tautan, dan fungsi berkas.

## Pengecualian wajib demi kompatibilitas
Jangan menerjemahkan atau mengganti:
- Kata kunci, sintaks, nama bawaan, dan aturan bahasa pemrograman.
- Nama API, protokol, standar, format data, ekstensi, paket, dependensi, perintah, dan variabel lingkungan yang diwajibkan pihak ketiga.
- Nama domain, URL, jalur publik, ID, nama layanan, serta kontrak integrasi yang sudah digunakan pihak lain.
- Nama berkas khusus platform seperti README, LICENSE, Dockerfile, dan berkas konfigurasi yang diwajibkan alat.
- Pengenal yang dipakai oleh impor, tautan, workflow, deployment, atau sistem produksi sebelum seluruh referensinya dapat diperbarui dan diuji.

## Perlindungan perubahan
- Pertahankan seluruh kode, fitur, riwayat, dan berkas yang sudah ada.
- Jangan menghapus atau menimpa berkas untuk menyelesaikan konflik nama.
- Sebelum mengganti nama jalur, inventarisasi semua referensi dan dependensi.
- Perubahan nama harus memperbarui seluruh impor, tautan, rute, konfigurasi, pengujian, dan workflow yang terkait.
- Perubahan massal dilakukan per repositori melalui perubahan yang dapat ditinjau dan dipulihkan.
- Jangan menyatakan penerapan selesai sebelum pemeriksaan kompatibilitas dan pengujian berhasil.

## Penerapan
- Repositori pusat menetapkan pedoman dan daftar pengecualian.
- Setiap repositori menerapkan pedoman ini pada penulisan baru.
- Audit berkala mengidentifikasi teks dan nama yang perlu disesuaikan.
- Migrasi nama lama dilakukan setelah inventarisasi dan pemeriksaan dampak; tidak dilakukan dengan penggantian kata secara membabi buta.

## Bahasa komunikasi
Gunakan Bahasa Indonesia untuk keluaran, dokumentasi, komentar, laporan, dan pesan sistem yang ditujukan kepada pengguna atau pengembang PlanetBintang.

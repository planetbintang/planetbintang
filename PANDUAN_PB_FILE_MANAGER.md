# PB INTI √ PATTEREN √
## Sistem File Manager mandiri
Aplikasi ini bekerja tanpa API pihak ketiga, tanpa Cloudflare R2, tanpa token GitHub, dan tanpa layanan sinkronisasi saat digunakan.
Repositori GitHub hanya menjadi tempat penyimpanan kode sumber dan bukan layanan yang dipanggil aplikasi.
## Berkas utama
- index.html: halaman utama, masuk, pengelola berkas, pola, dan pengaturan.
- pb_inti.css: gaya tampilan antarmuka.
- pb_inti.js: basis data lokal, autentikasi lokal, dan fungsi pengelolaan.
- _worker.js: penerus aset statis tanpa API eksternal.
- wrangler.toml: konfigurasi aset statis tanpa binding penyimpanan eksternal.
- PANDUAN_PB_FILE_MANAGER.md: dokumentasi sistem.
Berkas lama lain tidak dihapus.
## Aktivasi pemilik
Pada pembukaan pertama, identitas PBPEMILIK sudah ditetapkan.
Buat kata sandi pribadi minimal delapan karakter pada layar aktivasi.
Kata sandi tidak ditanam di dalam kode.
Kunci turunan dibuat dengan PBKDF2 SHA-256 dan salt acak.
Sesi masuk berlaku selama tab browser aktif.
Gunakan kata sandi kuat dan jangan membagikannya.
## Penyimpanan
Berkas dan folder disimpan dalam IndexedDB pada profil browser.
Unggah mendukung berbagai jenis berkas yang diizinkan browser.
Berkas teks dapat dibuka dan disunting melalui editor.
Berkas lain dapat dibuka melalui browser atau diunduh.
Folder dapat dibuat, dipindahkan, diganti nama, dan dihapus.
Penghapusan folder menghapus seluruh isi turunannya.
Cadangan dapat diekspor sebagai berkas JSON dan dipulihkan kembali.
Ekspor cadangan secara rutin dan simpan salinan di lokasi aman.
## Keamanan dan kapasitas
Ini adalah aplikasi lokal sisi klien, bukan server autentikasi.
Orang yang memiliki akses ke profil browser atau perangkat dapat mengakses data lokal melalui alat pengembang.
Kata sandi lokal tidak mengenkripsi isi berkas.
Penyimpanan bergantung pada kuota browser, ruang perangkat, dan kebijakan penghapusan data.
Tidak ada kapasitas tanpa batas yang dapat dijanjikan.
Jangan menyimpan data yang membutuhkan perlindungan server atau kontrol akses multi-pengguna.
## Penggunaan
Buka index.html melalui server berkas statis atau hosting statis.
Buka aplikasi pada browser modern yang mendukung IndexedDB dan Web Crypto.
Lakukan aktivasi pemilik saat pertama kali dibuka.
Buat folder atau berkas, unggah berkas, lalu kelola dari daftar.
Gunakan menu Pola untuk melihat katalog garis dan bentuk.
Gunakan menu Sistem untuk ekspor dan pemulihan cadangan.
## Fungsi yang tersedia
Buat folder pada lokasi yang sedang dibuka.
Buat berkas teks baru pada lokasi yang sedang dibuka.
Unggah satu atau banyak berkas ke folder aktif.
Cari berkas berdasarkan nama.
Buka folder melalui daftar dan jejak navigasi.
Buka berkas teks pada editor sederhana.
Unduh berkas ke perangkat.
Ubah nama berkas atau folder.
Pindahkan item ke folder lain.
Hapus berkas atau seluruh pohon folder.
Ekspor seluruh data sebagai cadangan JSON.
Pulihkan data dari cadangan JSON.
## Prinsip pemeliharaan
Jangan menghapus berkas lama yang tidak terkait.
Gunakan nama berkas baru dengan pemisah garis bawah.
Pertahankan antarmuka berbahasa Indonesia.
Tidak menggunakan GitHub Actions, workflow, atau Copilot.
Tidak ada integrasi eksternal dalam aplikasi yang berjalan.
Tidak ada sinkronisasi otomatis antarperangkat.
Tidak ada jaminan penyimpanan tanpa batas.
Penerbitan melalui internet tetap membutuhkan layanan hosting statis.

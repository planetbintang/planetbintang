# PB INTI √ · MODUL BINER PUSAT

## Berkas
- `PB_INTI_PUSAT.wasm`: modul WebAssembly pusat.
- `PB_INTI_PUSAT.bin`: penanda data biner dengan header PBIN.
- `pb_inti.js`: pemuat, pemeriksa, dan penghubung modul.
- Cabang: `io`.

## Fungsi modul WebAssembly
Modul mengekspor fungsi `pb_versi`.
Nilai versi yang diharapkan adalah `20261231`.
Aplikasi memeriksa hasil fungsi sebelum menandai modul aktif.
Modul dijalankan oleh mesin WebAssembly pada browser.
Modul ini adalah pemeriksaan versi dan kesiapan, bukan firewall.
Modul ini tidak mengautentikasi pemilik di server.
Modul ini tidak menyembunyikan kode halaman statis.
Modul ini tidak mengenkripsi seluruh data pengguna.
Modul ini tidak memberikan hak akses ke repositori GitHub.

## Fungsi data biner
Header berisi penanda `PBIN`.
Versi format saat ini adalah 1.
Bendera kemampuan saat ini bernilai 3.
Penanda penutup `PBIN` diperiksa saat pemuatan.
Ukuran berkas saat ini adalah 20 byte.
Berkas ini adalah data konfigurasi biner sederhana.
Berkas ini tidak berisi kata sandi atau token rahasia.

## Cara kerja pemuatan
1. Aplikasi meminta kedua berkas biner dari direktori utama.
2. Aplikasi memeriksa respons pengambilan berkas.
3. Aplikasi memeriksa panjang dan penanda data biner.
4. Browser mengompilasi dan menjalankan modul WebAssembly.
5. Aplikasi memanggil fungsi `pb_versi`.
6. Status antarmuka menampilkan status biner aktif jika cocok.
7. Jika pemeriksaan gagal, aplikasi tetap berjalan dalam mode tanpa modul.
8. Kegagalan dicatat pada konsol browser untuk pemeriksaan teknis.

## Batas keamanan
Jangan menganggap pemeriksaan sisi browser sebagai perlindungan akses.
Semua berkas frontend yang diterbitkan dapat diunduh pengunjung.
Jangan menyimpan kata sandi, token, kunci privat, atau rahasia dalam repositori.
Gunakan layanan autentikasi sisi server untuk melindungi data privat.
Gunakan sesi aman, cookie HttpOnly, Secure, dan SameSite pada server.
Gunakan pemeriksaan izin pada setiap permintaan baca dan tulis.
Simpan token GitHub hanya pada layanan server dengan izin minimum.
Gunakan HTTPS untuk seluruh lalu lintas aplikasi.
Sediakan pencadangan dan pemulihan data secara teruji.
Tetapkan kuota dan batas ukuran unggahan di sisi server.
Jangan menjanjikan kapasitas penyimpanan tanpa batas.

## Pemeliharaan
Pertahankan nama berkas biner agar pemuat menemukan aset.
Jika versi modul berubah, perbarui pemeriksaan versi pada JavaScript.
Periksa MIME WebAssembly pada layanan hosting.
Pastikan jalur aset sesuai dengan alamat penerbitan.
Uji modul pada browser sasaran sebelum menyatakan siap produksi.
Jangan menambahkan GitHub Actions, Workflow, atau Copilot.
Jangan menghapus berkas lama yang tidak terkait.
Tinjau perubahan sebelum menerbitkan versi baru.

## Status implementasi
Berkas biner sudah disimpan pada repositori cabang `io`.
Pemuat JavaScript sudah dihubungkan.
Keberhasilan commit dan pembacaan kembali berkas telah diperiksa.
Uji eksekusi pada browser produksi belum dilakukan.
Autentikasi saat ini masih bersifat lokal pada browser.
Penerbitan hosting dan penyimpanan server belum diaktifkan.

Pusat sistem: PB INTI √.

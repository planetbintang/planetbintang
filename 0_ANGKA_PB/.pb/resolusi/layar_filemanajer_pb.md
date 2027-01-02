# Resolusi Layar dan Kotak File Manager PB

## Identitas standar
Nama sistem: Resolusi PB
Pusat kendali: √
Direktori acuan: .pb/resolusi/
Nama berkas: layar_filemanajer_pb.md
Bahasa antarmuka: Bahasa Indonesia
Tema utama: putih dan biru

## Ukuran kanvas
Lebar: 3500 piksel
Tinggi: 1500 piksel
Orientasi: mendatar
Rasio aspek: 7:3
Ukuran acuan: 3500 × 1500 piksel
Ukuran minimum tampilan: menyesuaikan perangkat
Skala: responsif tanpa mengubah rasio desain

## Area layar
Area utama: layar kerja file manager
Area kepala: identitas sistem dan kendali
Area navigasi: direktori dan kategori
Area isi: daftar berkas dan folder
Area samping: rincian berkas terpilih
Area bawah: status penyimpanan dan aktivitas
Area tindakan: tombol tambah, buka, salin, pindah, dan unduh

## Tata letak
Gunakan kisi responsif untuk seluruh panel.
Pertahankan jarak dan ukuran teks yang konsisten.
Gunakan ruang kosong agar tampilan mudah dibaca.
Panel tidak boleh saling menimpa.
Daftar panjang harus dapat digulir.
Navigasi harus tetap dapat digunakan pada layar kecil.
Pada ponsel, panel samping berubah menjadi panel susun.
Pada tablet, jumlah kolom menyesuaikan lebar tersedia.
Pada desktop, manfaatkan bidang layar lebar.

## Identitas nama dan kode
Gunakan huruf A sampai Z dengan akhiran _pb.
Gunakan angka 0 sampai 9 dengan akhiran _pb.
Contoh indeks huruf: A_pb sampai Z_pb.
Contoh indeks angka: 0_pb sampai 9_pb.
Nama direktori dan berkas memakai pemisah garis bawah.
Hindari mengganti nama berkas lama yang masih berfungsi.
Jangan menghapus direktori atau kode yang telah tersedia.

## Warna dan keterbacaan
Warna dasar: putih.
Warna utama: biru.
Warna teks: biru tua atau hitam yang terbaca.
Gunakan kontras yang cukup untuk teks dan tombol.
Gunakan penanda fokus untuk navigasi papan ketik.
Animasi dibuat ringan dan tidak mengganggu.

## Perilaku file manager
Folder dapat dibuka dan ditutup.
Berkas dapat dipilih dan rincian dapat ditampilkan.
Alamat direktori ditampilkan secara jelas.
Status kosong, gagal, dan berhasil harus memiliki keterangan.
Operasi yang mengubah data meminta konfirmasi.
Jangan menghapus atau menimpa data tanpa persetujuan.

## Integrasi repositori
Spesifikasi ini menjadi acuan tampilan bersama PB.
Setiap repositori dapat menyesuaikan isi sesuai fungsi.
Pertahankan fitur dan struktur yang telah berjalan baik.
Gunakan pusat kendali √ sebagai identitas integrasi.
Perubahan lokal tidak boleh merusak fungsi repositori lain.

## Catatan implementasi
Resolusi 3500 × 1500 adalah kanvas desain, bukan batas perangkat.
Gunakan CSS responsif agar kanvas menyesuaikan viewport.
Gunakan gambar dan ikon yang tajam pada skala tinggi.
Uji tampilan pada ponsel, tablet, laptop, dan desktop.
Periksa navigasi, pemilihan berkas, dan keterbacaan sebelum rilis.

Status: standar rancangan awal.
Versi: 1.0.
Pemilik sistem: planetbintang.
Identitas organisasi: PT PLANETBINTANG dan PT PUTIHBIRU.
Penanda sistem: √.
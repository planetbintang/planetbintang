# √ KATALOG BENTUK PB FILEMANAJER
## Pusat bentuk, garis, titik, kotak, tombol, menu, dan media

Status: rancangan antarmuka telah dibuat pada repositori pb_panel_kontrol.pb.
Pusat kendali visual: √.
Palet utama: putih, biru, dan variasi biru muda.
Bahasa antarmuka: Bahasa Indonesia.
Pemisah nama berkas: garis bawah.

## 1. Tata bahasa bentuk
Titik `.` menjadi penanda posisi, titik fokus, dan titik sudut.
Garis bawah `_` menjadi garis mendatar atau alas kotak.
Garis tegak menjadi sisi kiri dan kanan.
Garis miring kiri dan kanan menjadi arah diagonal.
Tanda tambah `+` menjadi persilangan empat arah dan tindakan tambah.
Tanda silang `x` menjadi persilangan diagonal dan penanda tutup.
Simbol `√` menjadi pusat identitas dan pusat kendali.

## 2. Posisi titik
Titik kiri atas.
Titik tengah atas.
Titik kanan atas.
Titik kiri tengah.
Titik pusat.
Titik kanan tengah.
Titik kiri bawah.
Titik tengah bawah.
Titik kanan bawah.

## 3. Sistem garis dan bingkai
Garis tegak berdiri lurus ke atas.
Garis datar terbaring lurus ke samping.
Garis miring kiri.
Garis miring kanan.
Garis silang x.
Garis silang tambah +.
Kotak sudut terbuka.
Kotak bingkai penuh.
Kotak dengan titik pusat.
Kotak dengan simbol pusat √.

## 4. Sistem tombol dan menu
Tombol tindakan utama menggunakan bidang biru.
Tombol sekunder menggunakan bidang putih dan garis biru.
Tombol ikon memakai bentuk ringkas dan label aksesibel.
Menu utama memiliki jarak dan pemisah yang konsisten.
Menu pilihan tambahan memakai simbol tiga titik.
Tombol fokus keyboard memiliki garis fokus yang jelas.
Status terpilih menggunakan latar biru muda dan garis tegas.

## 5. Isi kotak filemanajer
Jenis teks: dokumen dan catatan.
Jenis angka: data dan tabel.
Jenis simbol: pola, karakter, dan rumus.
Jenis komponen: ikon, tombol, dan bagian antarmuka.
Jenis grafik: diagram batang dan bagan.
Jenis gambar: foto, ilustrasi, dan pratinjau.
Jenis video: media bergerak.
Jenis film: pratinjau layar lebar.

## 6. Ukuran dan tata letak
Area rancangan dasar mengikuti layar 3500 × 1500 piksel.
Rasio bidang dasar 7:3 dengan orientasi mendatar.
Tampilan menyesuaikan lebar desktop, tablet, dan ponsel.
Kartu media menggunakan kisi responsif.
Panel dan kartu memakai sudut membulat secukupnya.
Jarak antarbagian menjaga keterbacaan.

## 7. Struktur berkas penerapan
Repositori: planetbintang/pb_panel_kontrol.pb.
Folder: .pb/filemanajer/.
Berkas tampilan: bentuk_kotak_pb.html.
Berkas gaya: gaya_kotak_pb.css.
Berkas interaksi: pusat_bentuk_pb.js.

## 8. Prinsip keamanan dan pemeliharaan
Rancangan katalog tidak menghapus atau mengganti data berkas pengguna.
Tombol pada katalog adalah demonstrasi pilihan tampilan.
Fungsi unggah, hapus, pindah, dan simpan harus terhubung ke layanan terverifikasi.
Jangan menanam kata sandi, token, atau rahasia pada kode sisi klien.
Hormati preferensi pengurangan gerakan.
Pertahankan aksesibilitas keyboard dan label pembaca layar.
Jangan menambahkan GitHub Actions, workflow, atau Copilot.

## 9. Integrasi pusat √
Repositori pusat ini menyimpan acuan bentuk dan aturan desain.
Repositori aplikasi menyimpan implementasi HTML, CSS, dan JavaScript.
Perubahan berikutnya harus menjaga kesesuaian katalog dan implementasi.
Berkas lama tetap dipertahankan.

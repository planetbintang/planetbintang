# PB INTI √ · KATALOG LAPISAN PUSAT

## Tujuan
Folder ini menyimpan halaman pusat, aturan visual, dan indeks dua lapisan tekstur.

## Struktur
- PB_PUSAT_SISTEM.html: halaman pusat visual dan peta hubungan.
- .PB_LAPISAN_TITIK.css: lapisan tekstur titik.
- _PB_LAPISAN_GARIS.css: lapisan tekstur garis bawah.
- PB_PUSAT_SISTEM.js: indeks hitungan dan pengaktifan pusat.
- PB_KATALOG_LAPISAN.md: dokumentasi pemeliharaan.

## Pusat induk
Simbol pusat sistem adalah √.
Pusat menghubungkan seluruh lapisan tanpa mengambil alih fungsi penyimpanan.
Pusat menjadi acuan untuk penamaan, pengindeksan, dan tampilan.

## Lapisan titik
Simbol lapisan adalah titik (.). Inventaris awal mencatat 1.266 kemunculan
karakter titik dari delapan berkas sumber yang telah diperiksa.
Lapisan visual mengatur tekstur titik pada bidang, kartu, tombol, teks,
angka, tabel, formulir, media, dan elemen vektor.

## Lapisan garis bawah
Simbol lapisan adalah garis bawah (_). Inventaris awal mencatat 629
kemunculan karakter garis bawah dari delapan berkas sumber yang telah diperiksa.
Lapisan visual mengatur bingkai, batas, garis pemisah, sambungan,
garis fokus, dan aksen pada komponen antarmuka.

## Ringkasan inventaris
- Titik: 1.266.
- Garis bawah: 629.
- Total karakter: 1.895.
- Berkas sumber yang dihitung: 8.

Angka di atas adalah rekaman inventaris sumber terdahulu, bukan jumlah
berkas unik, bukan jumlah komponen visual unik, dan bukan jumlah seluruh
karakter di semua repositori. Hitung ulang bila sumber berubah.

## Urutan pemuatan
1. Muat lapisan titik.
2. Muat lapisan garis bawah.
3. Muat skrip indeks pusat.
4. Pertahankan lembar gaya dan skrip utama yang telah ada.

## Ketentuan perubahan
- Jangan menghapus atau mengganti berkas lama tanpa persetujuan.
- Pertahankan warna putih dan biru.
- Gunakan Bahasa Indonesia pada label dan dokumentasi.
- Gunakan garis bawah sebagai pemisah nama berkas.
- Jangan menambahkan GitHub Actions, Workflow, atau Copilot.
- Jangan menaruh token, kata sandi, atau rahasia di berkas publik.
- Uji tampilan pada ponsel, tablet, dan desktop sebelum rilis.
- Perubahan lapisan tidak boleh mengubah data pengguna.

## Hubungan ke sistem utama
Halaman utama repositori tetap menjadi titik masuk.
Pusat lapisan dibuka melalui tautan dari halaman utama.
Berkas tekstur lama di akar repositori tetap dipertahankan.
Lapisan baru menjadi pengelompokan dan dokumentasi yang terpisah.

## Pemeliharaan
Periksa tautan relatif setelah pemindahan folder.
Periksa jumlah karakter bila berkas sumber berubah.
Pastikan setiap lapisan dapat dibaca tanpa skrip pihak ketiga.
Pastikan simbol pusat √ tetap terlihat pada ukuran layar kecil.


## Modul bentuk garis
Folder `garis_bentuk/` menambahkan sepuluh variasi bentuk garis yang dikendalikan oleh pusat √.

### Garis lurus
- `_lurus_tegak.css`: garis lurus tegak ke atas.
- `_lurus_miring_kiri.css`: garis lurus miring ke kiri.
- `_lurus_miring_kanan.css`: garis lurus miring ke kanan.
- `_lurus_tengah.css`: garis lurus pada posisi tengah.
- `_lurus_atas.css`: garis lurus pada posisi atas.

### Garis lengkung
- `_lengkung_atas.css`: garis lengkung mengarah ke atas.
- `_lengkung_miring_kiri.css`: garis lengkung miring ke kiri.
- `_lengkung_miring_kanan.css`: garis lengkung miring ke kanan.
- `_lengkung_tengah.css`: garis lengkung pada posisi tengah.
- `_lengkung_atas_posisi.css`: garis lengkung pada posisi atas.

### Penghubung dan katalog
- `PB_PUSAT_BENTUK_GARIS.css`: penghubung seluruh sepuluh lembar gaya.
- `PB_KATALOG_BENTUK_GARIS.html`: halaman pratinjau bentuk.
- `PB_INDEKS_BENTUK_GARIS.json`: daftar jalur dan kelas CSS.

Setiap bentuk memiliki berkas tersendiri, kelas CSS tersendiri, dan palet putih biru. Modul ini ditambahkan tanpa menghapus lapisan titik, garis, atau berkas terdahulu.\n
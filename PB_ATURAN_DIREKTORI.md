# ATURAN DIREKTORI √ PB INTI

## Tujuan
Dokumen ini menetapkan aturan pengendalian direktori lintas repositori planetbintang melalui pusat `planetbintang/pb_`.

## Prinsip perlindungan
1. Semua folder, subfolder, dan file yang sudah ada dipertahankan.
2. Tidak ada penghapusan, pemindahan, atau penggantian nama massal tanpa audit isi, pemeriksaan tautan, dan persetujuan khusus.
3. Pusat menyimpan katalog struktur aktual, bukan salinan file aplikasi.
4. Struktur tiap repositori diperiksa berdasarkan cabang utama yang tercatat di peta integrasi.
5. Repositori dengan pohon GitHub terpotong atau gagal diambil harus ditandai belum lengkap.
6. File rahasia, token, kata sandi, sertifikat privat, dan kunci tidak boleh dimasukkan ke katalog publik.
7. Nama baru menggunakan Bahasa Indonesia dan pemisah garis bawah bila tidak merusak kompatibilitas.
8. Nama file lama tidak diubah otomatis karena dapat dipakai oleh tautan, impor kode, hosting, atau proses build.
9. File konfigurasi dan direktori bawaan platform tetap dipertahankan. Tidak membuat GitHub Actions, Workflow, atau Copilot baru.
10. Pengubahan isi GitHub harus menggunakan akses terautentikasi yang aman. Jangan menaruh token di HTML atau JavaScript publik.

## Susunan kendali
- `PB_PUSAT_SISTEM.html`: antarmuka pusat, filemanager baca, dan terminal perintah.
- `PB_PETA_INTEGRASI.json`: identitas, cabang, kelompok, dan status koneksi repositori.
- `PB_INDEKS_DIREKTORI.json`: indeks metadata seluruh 50 repositori, jumlah folder/berkas, SHA pohon, dan status pohon terpotong.
- `PB_PENGELOLA_DIREKTORI.js`: pemindaian seluruh repositori, pencarian jalur, navigasi, ekspor, dan pemeriksaan SHA.
- `PB_KATALOG_DIREKTORI.json`: catatan pemetaan rinci bertahap, bukan sumber kebenaran tunggal.
- `PB_PENGHUBUNG_MODUL.js`: navigasi bersama pada halaman repositori.

## Perintah terminal
- `pb_bantuan`: daftar perintah.
- `pb_daftar`: daftar repositori.
- `pb_cari <kata>`: cari repositori.
- `pb_buka <nama>`: buka repositori.
- `pb_direktori <repo> [jalur]`: tampilkan direktori dan subdirektori.
- `pb_pohon <repo> [jalur]`: tampilkan pohon direktori.
- `pb_daftar_direktori <repo>`: daftar semua entri pohon.
- `pb_cari_berkas <repo> <kata>`: cari nama jalur file atau folder.
- `pb_buka_direktori <repo> <jalur>`: buka folder di GitHub.
- `pb_buka_berkas <repo> <jalur>`: buka file di GitHub.
- `pb_sinkron <repo>`: ambil ulang pohon aktual dan bandingkan SHA dengan katalog pusat.
- `pb_status_direktori`: tampilkan jumlah katalog dan cache pohon.
- `pb_pindai_direktori [repositori]`: pindai satu atau seluruh repositori.
- `pb_cari_direktori <kata>`: cari jalur pada hasil pemindaian.
- `pb_lihat_direktori <repositori> [jalur]`: tampilkan isi direktori hasil pemindaian.
- `pb_sinkron_direktori [repositori]`: bandingkan SHA pohon aktual dengan indeks pusat.
- `pb_ekspor_direktori`: ekspor hasil pemindaian menjadi JSON lokal.
- `pb_segarkan`: muat ulang katalog.
- `pb_status`: ringkasan pusat.

## Batas kemampuan
Terminal pada GitHub Pages berjalan di peramban. Ia dapat membaca pohon publik dan membuka halaman GitHub, tetapi tidak dapat menulis, memindahkan, menghapus, atau membuat file GitHub tanpa layanan terautentikasi. Perintah sinkronisasi pada tahap ini adalah pemeriksaan baca saja.

## Status inventaris
Indeks metadata mencatat 50 repositori: 44 pohon utuh dan 6 pohon terpotong oleh GitHub API. Enam pohon tersebut perlu pemindaian lanjutan atau pembacaan bertingkat. Jangan menyatakan seluruh isi direktori telah lengkap hanya karena nama repositorinya tercatat.

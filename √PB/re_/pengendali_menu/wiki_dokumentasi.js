"use strict";
window.PB_DEFINISI_MENU=window.PB_DEFINISI_MENU||{};
window.PB_DEFINISI_MENU["wiki_dokumentasi"]={
  "slug": "wiki_dokumentasi",
  "nama": "Wiki dan Dokumentasi",
  "deskripsi": "Pusat pengetahuan dan panduan.",
  "berkas_pengendali": "wiki_dokumentasi.js",
  "fitur": [
    {
      "id": "halaman_utama",
      "nama": "Halaman utama",
      "berkas": "halaman_utama.js",
      "tujuan": "Mengelola halaman pengetahuan, revisi, panduan, dan referensi. Fungsi halaman utama. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/repos/planetbintang/planetbintang.com/contents?path=Dokumentasi&ref=io",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://wiki_dokumentasi/halaman_utama",
      "operasi": "Baca data, tampilkan rincian, dan buka halaman pengelolaan resmi.",
      "berkas_pengendali": "wiki_dokumentasi.js"
    },
    {
      "id": "semua_halaman",
      "nama": "Semua halaman",
      "berkas": "semua_halaman.js",
      "tujuan": "Mengelola halaman pengetahuan, revisi, panduan, dan referensi. Fungsi semua halaman. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/repos/planetbintang/planetbintang.com/contents?path=Dokumentasi&ref=io",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://wiki_dokumentasi/semua_halaman",
      "operasi": "Baca data, tampilkan rincian, dan buka halaman pengelolaan resmi.",
      "berkas_pengendali": "wiki_dokumentasi.js"
    },
    {
      "id": "halaman_baru",
      "nama": "Halaman baru",
      "berkas": "halaman_baru.js",
      "tujuan": "Mengelola halaman pengetahuan, revisi, panduan, dan referensi. Fungsi halaman baru. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/repos/planetbintang/planetbintang.com/contents?path=Dokumentasi&ref=io",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://wiki_dokumentasi/halaman_baru",
      "operasi": "Buat atau tambahkan melalui formulir resmi GitHub setelah autentikasi.",
      "berkas_pengendali": "wiki_dokumentasi.js"
    },
    {
      "id": "riwayat_perubahan",
      "nama": "Riwayat perubahan",
      "berkas": "riwayat_perubahan.js",
      "tujuan": "Mengelola halaman pengetahuan, revisi, panduan, dan referensi. Fungsi riwayat perubahan. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/repos/planetbintang/planetbintang.com/contents?path=Dokumentasi&ref=io",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://wiki_dokumentasi/riwayat_perubahan",
      "operasi": "Baca data, tampilkan rincian, dan buka halaman pengelolaan resmi.",
      "berkas_pengendali": "wiki_dokumentasi.js"
    },
    {
      "id": "revisi_halaman",
      "nama": "Revisi halaman",
      "berkas": "revisi_halaman.js",
      "tujuan": "Mengelola halaman pengetahuan, revisi, panduan, dan referensi. Fungsi revisi halaman. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/repos/planetbintang/planetbintang.com/contents?path=Dokumentasi&ref=io",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://wiki_dokumentasi/revisi_halaman",
      "operasi": "Baca data, tampilkan rincian, dan buka halaman pengelolaan resmi.",
      "berkas_pengendali": "wiki_dokumentasi.js"
    },
    {
      "id": "panduan_penggunaan",
      "nama": "Panduan penggunaan",
      "berkas": "panduan_penggunaan.js",
      "tujuan": "Mengelola halaman pengetahuan, revisi, panduan, dan referensi. Fungsi panduan penggunaan. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/repos/planetbintang/planetbintang.com/contents?path=Dokumentasi&ref=io",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://wiki_dokumentasi/panduan_penggunaan",
      "operasi": "Baca data, tampilkan rincian, dan buka halaman pengelolaan resmi.",
      "berkas_pengendali": "wiki_dokumentasi.js"
    },
    {
      "id": "referensi_sistem",
      "nama": "Referensi sistem",
      "berkas": "referensi_sistem.js",
      "tujuan": "Mengelola halaman pengetahuan, revisi, panduan, dan referensi. Fungsi referensi sistem. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/repos/planetbintang/planetbintang.com/contents?path=Dokumentasi&ref=io",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://wiki_dokumentasi/referensi_sistem",
      "operasi": "Baca data, tampilkan rincian, dan buka halaman pengelolaan resmi.",
      "berkas_pengendali": "wiki_dokumentasi.js"
    },
    {
      "id": "pengaturan_wiki",
      "nama": "Pengaturan wiki",
      "berkas": "pengaturan_wiki.js",
      "tujuan": "Mengelola halaman pengetahuan, revisi, panduan, dan referensi. Fungsi pengaturan wiki. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/repos/planetbintang/planetbintang.com/contents?path=Dokumentasi&ref=io",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://wiki_dokumentasi/pengaturan_wiki",
      "operasi": "Periksa konfigurasi; penyimpanan perubahan memerlukan autentikasi dan izin pemilik.",
      "berkas_pengendali": "wiki_dokumentasi.js"
    }
  ],
  "tujuan": "Mengelola halaman pengetahuan, revisi, panduan, dan referensi."
};

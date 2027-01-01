"use strict";
window.PB_DEFINISI_MENU=window.PB_DEFINISI_MENU||{};
window.PB_DEFINISI_MENU["beranda"]={
  "slug": "beranda",
  "nama": "Beranda",
  "deskripsi": "Dasbor dan aktivitas utama.",
  "berkas_pengendali": "beranda.js",
  "fitur": [
    {
      "id": "ringkasan_aktivitas",
      "nama": "Ringkasan aktivitas",
      "berkas": "ringkasan_aktivitas.js",
      "tujuan": "Meninjau aktivitas akun, pemberitahuan, dan pintasan menuju repositori. Fungsi ringkasan aktivitas. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/users/planetbintang/events?per_page=30",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://beranda/ringkasan_aktivitas",
      "operasi": "Baca data, tampilkan rincian, dan buka halaman pengelolaan resmi.",
      "berkas_pengendali": "beranda.js"
    },
    {
      "id": "umpan_aktivitas",
      "nama": "Umpan aktivitas",
      "berkas": "umpan_aktivitas.js",
      "tujuan": "Meninjau aktivitas akun, pemberitahuan, dan pintasan menuju repositori. Fungsi umpan aktivitas. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/users/planetbintang/events?per_page=30",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://beranda/umpan_aktivitas",
      "operasi": "Baca data, tampilkan rincian, dan buka halaman pengelolaan resmi.",
      "berkas_pengendali": "beranda.js"
    },
    {
      "id": "pemberitahuan_terbaru",
      "nama": "Pemberitahuan terbaru",
      "berkas": "pemberitahuan_terbaru.js",
      "tujuan": "Meninjau aktivitas akun, pemberitahuan, dan pintasan menuju repositori. Fungsi pemberitahuan terbaru. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/users/planetbintang/events?per_page=30",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://beranda/pemberitahuan_terbaru",
      "operasi": "Buat atau tambahkan melalui formulir resmi GitHub setelah autentikasi.",
      "berkas_pengendali": "beranda.js"
    },
    {
      "id": "repositori_terbaru",
      "nama": "Repositori terbaru",
      "berkas": "repositori_terbaru.js",
      "tujuan": "Meninjau aktivitas akun, pemberitahuan, dan pintasan menuju repositori. Fungsi repositori terbaru. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/users/planetbintang/repos?per_page=30&sort=updated",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://beranda/repositori_terbaru",
      "operasi": "Buat atau tambahkan melalui formulir resmi GitHub setelah autentikasi.",
      "berkas_pengendali": "beranda.js"
    },
    {
      "id": "rekomendasi_repositori",
      "nama": "Rekomendasi repositori",
      "berkas": "rekomendasi_repositori.js",
      "tujuan": "Meninjau aktivitas akun, pemberitahuan, dan pintasan menuju repositori. Fungsi rekomendasi repositori. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/users/planetbintang/repos?per_page=30&sort=updated",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://beranda/rekomendasi_repositori",
      "operasi": "Baca data, tampilkan rincian, dan buka halaman pengelolaan resmi.",
      "berkas_pengendali": "beranda.js"
    },
    {
      "id": "pintasan_sistem",
      "nama": "Pintasan sistem",
      "berkas": "pintasan_sistem.js",
      "tujuan": "Meninjau aktivitas akun, pemberitahuan, dan pintasan menuju repositori. Fungsi pintasan sistem. Menyediakan tampilan khusus untuk daftar, rincian, dan tindakan yang relevan.",
      "endpoint": "/users/planetbintang/events?per_page=30",
      "metode": "GET",
      "urlKind": "api",
      "apiNote": "Data publik dibaca melalui GitHub API. Operasi perubahan memerlukan autentikasi dan izin pemilik.",
      "alamat": "pb://beranda/pintasan_sistem",
      "operasi": "Baca data, tampilkan rincian, dan buka halaman pengelolaan resmi.",
      "berkas_pengendali": "beranda.js"
    }
  ],
  "tujuan": "Meninjau aktivitas akun, pemberitahuan, dan pintasan menuju repositori."
};

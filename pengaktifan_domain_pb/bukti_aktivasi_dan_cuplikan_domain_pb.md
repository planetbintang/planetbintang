# BUKTI NYATA AKTIVASI DAN CUPLIKAN DOMAIN PB

## Tujuan

Dokumen ini mengatur bukti yang harus tersedia sebelum planetbintang.io atau planetbintang.com diberi status AKTIF. Cuplikan layar hanya boleh berasal dari halaman domain yang benar-benar dapat diakses pada saat pemeriksaan. Gambar rancangan, ilustrasi, halaman lokal, tangkapan layar tiruan, atau gambar yang dibuat secara sintetis tidak boleh disebut bukti domain aktif.

## Status pemeriksaan saat ini

| Komponen | Status | Bukti |
|---|---|---|
| planetbintang.io | BELUM TERVERIFIKASI DARI SESI INI | Akses langsung tidak berhasil diperoleh melalui pemeriksaan yang tersedia. |
| planetbintang.com | BELUM TERVERIFIKASI DARI SESI INI | Akses langsung tidak berhasil diperoleh melalui pemeriksaan yang tersedia. |
| DNS dan delegasi | BELUM TERVERIFIKASI | Belum ada hasil kueri DNS otoritatif dan resolver publik yang dilampirkan. |
| TLS dan sertifikat | BELUM TERVERIFIKASI | Belum ada hasil pemeriksaan sertifikat dan rantai kepercayaan yang dilampirkan. |
| Fungsi aplikasi | BELUM TERVERIFIKASI | Belum ada uji fungsi produksi yang direkam. |
| Pengelolaan domain | BELUM TERVERIFIKASI | Belum ada bukti operasi administrasi yang berhasil pada sistem produksi. |

Status ini bukan pernyataan bahwa domain pasti mati. Status ini berarti bukti yang diperlukan belum tersedia dan tidak boleh digantikan dengan asumsi.

## Bukti minimum untuk setiap domain

1. Cuplikan halaman utama pada alamat HTTPS domain yang diuji, dengan bilah alamat terlihat dan nama host terbaca.
2. Cuplikan halaman fungsi utama setelah fungsi tersebut berhasil dijalankan.
3. Hasil pemeriksaan DNS untuk A, AAAA bila digunakan, NS, CAA, dan DNSSEC/DS bila diaktifkan.
4. Hasil pemeriksaan TLS yang memperlihatkan nama sertifikat, SAN, penerbit, masa berlaku, dan rantai kepercayaan.
5. Hasil pemeriksaan HTTP yang mencatat URL akhir, kode status, pengalihan, dan waktu pemeriksaan.
6. Bukti pengujian fungsi yang relevan, misalnya masuk administrator, perubahan konfigurasi uji, pencatatan audit, dan pembatalan perubahan.
7. Bukti bahwa akun registrar dilindungi MFA dan transfer lock, tanpa menampilkan kata sandi, token, kode EPP, atau kode pemulihan.

## Tata cara mengambil cuplikan nyata

- Buka domain melalui peramban pada perangkat yang terhubung ke internet.
- Pastikan bilah alamat menampilkan domain yang tepat dan HTTPS valid.
- Ambil tangkapan layar langsung dari peramban; jangan mengganti teks, alamat, status, atau elemen halaman.
- Untuk fungsi, lakukan tindakan uji yang disetujui pada lingkungan uji atau data non-produksi. Jangan mengubah DNS produksi hanya demi membuat gambar.
- Catat tanggal dan waktu pemeriksaan beserta zona waktu, perangkat/peramban, URL, hasil HTTP, dan hasil pemeriksaan TLS.
- Simpan gambar asli tanpa manipulasi pada direktori bukti dengan akses terbatas. Salinan publik harus menyembunyikan alamat surel pribadi, alamat IP administrasi, identitas pengguna, token, dan informasi rahasia.
- Catat hash SHA-256 berkas asli dan siapa yang mengambil serta menyetujui bukti.
- Perbarui register status setelah semua pemeriksaan selesai.

## Struktur arsip bukti yang disarankan

- `bukti_aktivasi_domain_pb/planetbintang_io/`
- `bukti_aktivasi_domain_pb/planetbintang_com/`

Setiap direktori hanya boleh dibuat ketika berkas bukti nyata tersedia. Jangan membuat direktori kosong atau mengisi berkas gambar dengan gambar tiruan.

## Kriteria publikasi cuplikan

Cuplikan boleh ditampilkan sebagai “Bukti domain aktif” hanya jika:
- domain dapat diakses publik melalui HTTPS;
- sertifikat tepercaya cocok dengan nama host;
- DNS mengarah ke layanan yang benar;
- fungsi yang disebutkan telah diuji;
- tanggal bukti masih relevan;
- bukti tidak menampilkan rahasia atau data pribadi.

Jika salah satu syarat belum terpenuhi, beri label “Belum terverifikasi” dan jangan tampilkan lencana “Aktif”.

## Pembaruan status

Setiap pembaruan harus menyertakan waktu pemeriksaan, pemeriksa, domain, hasil teknis, tautan bukti internal, dan persetujuan. Perubahan status harus dapat ditelusuri dan dikembalikan bila pemeriksaan berikutnya gagal.


## Pengambilan cuplikan otomatis

Pengambilan cuplikan dijalankan oleh GitHub Actions melalui alur `.github/workflows/cuplikan_otomatis_domain_pb.yml` dan skrip `pengambil_cuplikan_otomatis.mjs`.

- Jadwal otomatis: setiap enam jam.
- Pengambilan manual: jalankan alur **Cuplikan Otomatis Domain PB** melalui GitHub Actions.
- Sasaran: `https://planetbintang.io/` dan `https://planetbintang.com/`.
- Peramban otomatis menggunakan Chromium dengan validasi sertifikat HTTPS aktif.
- Gambar PNG hanya disimpan bila respons HTTP berada pada rentang 2xx, alamat akhir tetap pada domain sasaran atau subdomain www yang sesuai, dan sertifikat TLS tervalidasi.
- Setiap gambar disertai waktu pemeriksaan UTC dan hash SHA-256 dalam register status.
- Bila salah satu syarat gagal, gambar domain tersebut tidak diterbitkan; hasil kegagalan dicatat pada `status_cuplikan_otomatis.yaml`.
- Hasil disimpan pada direktori `cuplikan_otomatis/` dan diperbarui pada cabang `io`. Arsip tindakan GitHub juga disimpan selama 30 hari.

### Lokasi hasil

- `cuplikan_otomatis/planetbintang_io.png`
- `cuplikan_otomatis/planetbintang_com.png`
- `cuplikan_otomatis/status_cuplikan_otomatis.yaml`

Berkas PNG belum tersedia sampai pelaksanaan otomatis pertama berhasil. Tidak ada gambar ilustrasi atau gambar buatan yang digunakan untuk menggantikan cuplikan situs. Status keseluruhan domain tetap **BELUM TERVERIFIKASI** sampai seluruh gerbang DNS, TLS, fungsi, dan persetujuan yang relevan terpenuhi.

### Pemicu dan pemeriksaan

Alur dapat dijalankan melalui halaman tindakan repositori: sumber internal yang tidak dipublikasikan

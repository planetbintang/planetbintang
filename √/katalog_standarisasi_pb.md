# Katalog standardisasi repositori √ PB

Status: berlaku untuk repositori ini.
Cabang acuan: io.
Pusat sistem: direktori √.
Tujuan: menjaga konsistensi nama, jalur, isi, dan integrasi.

## Aturan nama
1. Gunakan bahasa Indonesia untuk nama baru yang dikelola sendiri.
2. Gunakan huruf kecil untuk folder dan berkas.
3. Gunakan garis bawah sebagai pemisah kata.
4. Pertahankan ekstensi sesuai format berkas.
5. Pertahankan README.md sebagai nama standar GitHub.
6. Pertahankan .gitignore sebagai nama standar Git.
7. Pertahankan nama wajib platform dan alat pembangunan.
8. Jangan gunakan spasi pada nama jalur baru.
9. Hindari karakter yang mengganggu lintas sistem operasi.
10. Direktori √ adalah direktori pusat yang dipertahankan.

## Pemetaan direktori
- css menjadi gaya.
- db menjadi basis_data.
- digital menjadi identitas_digital.
- html menjadi halaman.
- js menjadi skrip.
- pebe menjadi konfigurasi_host.
- dokumentasi_planetbintang tetap dipertahankan.
- √ tetap dipertahankan sebagai pusat sistem.

## Pemetaan berkas
- mainstyles.css menjadi gaya_utama.css.
- componentstyles.css menjadi gaya_komponen.css.
- responsivestyles.css menjadi gaya_responsif.css.
- homepage.html menjadi beranda.html.
- dashboard.html menjadi dasbor.html.
- documentation.html menjadi dokumentasi.html.
- mainapp.js menjadi aplikasi_utama.js.
- uicomponents.js menjadi komponen_antarmuka.js.
- apiutils.js menjadi utilitas_api.js.
- schema.sql menjadi skema_basis_data.sql.
- databasedocs.sql menjadi dokumentasi_basis_data.sql.
- samplequeries.sql menjadi contoh_kueri.sql.
- brandguidelines.txt menjadi panduan_merek.txt.
- colorpalette.txt menjadi palet_warna.txt.
- typographysystem.txt menjadi sistem_tipografi.txt.
- host_dns.json menjadi konfigurasi_host_dns.json.
- PB_TERMINAL_UTAMA.html menjadi terminal_utama_pb.html.

## Aturan isi kode
1. Terjemahkan teks antarmuka dan pesan pengguna ke bahasa Indonesia.
2. Terjemahkan komentar dan dokumentasi yang dikelola proyek.
3. Jangan menerjemahkan kata kunci HTML, CSS, JavaScript, SQL, atau JSON.
4. Jangan menerjemahkan nama API, atribut standar, protokol, dan pustaka.
5. Pertahankan nama kelas dan fungsi yang menjadi kontrak lintas berkas.
6. Pertahankan skema basis data dan nama kolom yang sudah dipakai.
7. Perbarui semua jalur stylesheet dan skrip setelah pemindahan.
8. Periksa tautan relatif pada seluruh halaman.
9. Jangan menambahkan kredensial atau rahasia ke kode.
10. Tandai data contoh sebagai data simulasi.

## Integritas
- Perubahan dilakukan pada cabang io.
- Perubahan nama dilakukan dengan riwayat Git.
- Berkas yang tidak dipahami tidak dihapus.
- Berkas simbol di direktori √ dipertahankan.
- Tidak menggunakan GitHub Actions, Workflow, atau Copilot.
- Periksa perbedaan sebelum rilis.
- Uji halaman pada peramban setelah publikasi.
- Uji jalur lokal dan navigasi.
- Uji pemuatan CSS dan JavaScript.
- Uji JSON dengan pengurai JSON.
- Uji SQL pada basis data uji sebelum produksi.

## Pusat integrasi
Direktori √ menyimpan acuan katalog, identitas sistem, dan dokumentasi pusat.
Setiap modul harus menjelaskan tujuan, jalur, dependensi, dan cara verifikasi.
Integrasi lintas repositori memerlukan izin resmi dan pemeriksaan manual.
Tidak ada proses latar belakang otomatis yang dijalankan oleh dokumen ini.

## Daftar verifikasi rilis
- [ ] Nama folder mengikuti pola.
- [ ] Nama berkas mengikuti pola.
- [ ] Ekstensi dan format dipertahankan.
- [ ] Semua jalur relatif diperbarui.
- [ ] Teks antarmuka memakai bahasa Indonesia.
- [ ] Komentar dan dokumentasi ditinjau.
- [ ] Tidak ada rahasia dalam berkas.
- [ ] Berkas lama tetap tersedia melalui riwayat.
- [ ] Halaman utama dapat dimuat.
- [ ] Gaya halaman dapat dimuat.
- [ ] Skrip halaman dapat dimuat.
- [ ] Tautan navigasi berfungsi.
- [ ] Pemeriksaan aksesibilitas dilakukan.
- [ ] Hasil uji dicatat.
- [ ] Rilis dapat dipulihkan.

√ planetbintang — acuan penamaan dan integrasi repositori.

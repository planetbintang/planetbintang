# DEWASAWEB

## Identitas
Kerangka kerja pengelolaan situs, halaman, tema, komponen, ekstensi, media, publikasi, dan antarmuka web PlanetBintang.

## Modul inti
- inti: siklus hidup aplikasi, konfigurasi, dan pemuatan modul.
- situs: pengelolaan banyak situs dan ruang kerja.
- halaman: penyuntingan halaman, rute, dan metadata.
- tema: tata letak, gaya, komponen visual, dan aset.
- ekstensi: registrasi, izin, aktivasi, dan kompatibilitas ekstensi.
- komponen: komponen antarmuka yang dapat digunakan ulang.
- media: unggah, metadata, transformasi, dan penyajian media.
- publikasi: validasi, pratinjau, penerbitan, dan pemulihan versi.
- api: antarmuka REST, autentikasi, pembatasan laju, dan dokumentasi.
- keamanan: sanitasi masukan, perlindungan sesi, dan kebijakan akses.

## Kontrak integrasi
DEWASAWEB memakai DEWASANYA untuk menjalankan layanan backend, DEWASADQL untuk akses data melalui lapisan repositori, dan DEWASAPANEL untuk administrasi. Modul wajib memiliki validasi masukan, pencatatan aktivitas, penanganan kesalahan, dan pengujian.

## Prinsip implementasi
Pertahankan kompatibilitas, jangan menimpa data pengguna, pisahkan konfigurasi rahasia dari kode, dan sediakan antarmuka ekstensi yang terversi.

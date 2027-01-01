# DEWASAPANEL

## Identitas
Kerangka panel administrasi untuk domain, DNS, hosting, server, akun, keamanan, pencadangan, dan pemantauan PlanetBintang.

## Modul inti
- inti: kerangka panel, navigasi, dan pengaturan.
- dasbor: ringkasan status dan indikator operasional.
- domain: domain, alias, dan pemetaan situs.
- dns: zona, rekaman, validasi, dan propagasi.
- hosting: ruang situs, batas sumber daya, dan konfigurasi layanan.
- server: inventaris, status, kapasitas, dan pemeliharaan.
- akun: pengguna, kelompok, peran, dan izin.
- keamanan: sertifikat, kebijakan akses, dan audit.
- pencadangan: jadwal, retensi, verifikasi, dan pemulihan.
- pemantauan: kesehatan layanan, log, metrik, dan peringatan.
- api: operasi administrasi yang terautentikasi.

## Kontrak integrasi
DEWASAPANEL mengendalikan operasi melalui API DEWASANYA. Informasi konfigurasi dan status persisten disimpan melalui DEWASADQL. Pengelolaan situs DEWASAWEB dilakukan melalui API resmi, bukan dengan mengubah berkas secara membabi buta.

## Prinsip implementasi
Terapkan hak akses minimum, konfirmasi untuk operasi destruktif, pencatatan audit, perlindungan CSRF, dan pemisahan data rahasia. Operasi server harus memiliki pemeriksaan prasyarat dan mekanisme pemulihan.

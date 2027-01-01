# DEWASANYA

## Identitas
Kerangka runtime dan backend untuk menjalankan layanan, proses, tugas terjadwal, antrean, dan integrasi aplikasi PlanetBintang.

## Modul inti
- inti: bootstrap, konfigurasi, dan siklus hidup runtime.
- runtime: lingkungan eksekusi dan pengelolaan dependensi.
- proses: pembuatan, penghentian, pemantauan, dan isolasi proses.
- layanan: registrasi, kesehatan, dan pengelolaan layanan.
- antrean: antrean tugas, percobaan ulang, dan kendali konkurensi.
- autentikasi: identitas, sesi, token, dan pemeriksaan izin.
- integrasi: adaptor untuk DEWASAWEB, DEWASAPANEL, dan DEWASADQL.
- api: gerbang layanan dan validasi kontrak.
- pencatatan: log terstruktur, jejak audit, dan metrik.
- keamanan: batas sumber daya, validasi, dan isolasi eksekusi.

## Kontrak integrasi
DEWASANYA menyediakan layanan backend untuk DEWASAWEB dan DEWASAPANEL. Akses basis data harus melalui adaptor DEWASADQL, bukan melalui kueri tersebar di modul aplikasi.

## Prinsip implementasi
Gunakan konfigurasi eksplisit, batas waktu proses, penanganan kegagalan, pemeriksaan kesehatan, dan pengujian unit serta integrasi. Jangan mengeksekusi kode atau perintah yang berasal dari pengguna tanpa validasi dan pembatasan hak akses.

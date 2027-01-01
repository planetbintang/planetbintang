# Pemeriksaan arsitektur POLISTIK

## Bagian yang sudah memiliki kode
- Penguraian alamat HTTP, HTTPS, dan PB.
- Kebijakan navigasi dan daftar host terlarang.
- Riwayat sesi.
- Tokenisasi HTML dasar.
- Pembentukan pohon dokumen dasar.
- Penguraian deklarasi CSS sederhana.
- Tata letak blok vertikal sederhana.
- Daftar perintah gambar dan kontrak pelaksana.
- Bentuk permintaan HTTPS dan kontrak transport aman.
- Kebijakan konten dasar.
- Penyimpanan sesi sementara.
- Pengenal jenis media.
- Pendaftaran jalur ekstensi PB.

## Bagian yang belum boleh dianggap siap
- Kepatuhan penuh WHATWG HTML dan CSS.
- Mesin JavaScript dan WebAssembly.
- Transport jaringan TLS dengan verifikasi sertifikat.
- DNS, HTTP/2, HTTP/3, cache HTTP dan pengalihan.
- Proses terisolasi dan model keamanan situs.
- Penggambar perangkat keras, font, komposisi, dan akselerasi.
- Audio, video, codec, dan perlindungan konten.
- Aksesibilitas dan antarmuka platform.

## Kriteria sebelum rilis
Setiap bagian harus memiliki pengujian unit, uji integrasi, uji keamanan, dan uji kompatibilitas web. Jangan mengaktifkan eksekusi skrip halaman sebelum isolasi proses dan kebijakan asal diterapkan.

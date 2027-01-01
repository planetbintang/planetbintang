# STANDAR PEMERIKSAAN KEAMANAN DOMAIN DAN SISTEM PB

## Pemeriksaan berkala

### Setiap hari
- Periksa ketersediaan HTTPS, DNS, dan layanan utama.
- Periksa kegagalan pembaruan sertifikat dan anomali lalu lintas.
- Periksa pemberitahuan perubahan registrar, nameserver, dan konfigurasi.

### Setiap minggu
- Tinjau log akses administratif, login gagal, perubahan hak akses, dan peringatan keamanan.
- Periksa cadangan terbaru dan kegagalan tugas pencadangan.
- Periksa perubahan berkas konfigurasi gerbang, DNS, dan firewall.

### Setiap bulan
- Terapkan pembaruan keamanan sistem operasi dan komponen setelah pengujian.
- Tinjau akun, kunci SSH, token DNS, dan akses pipeline.
- Periksa masa berlaku domain dan sertifikat.
- Jalankan pemindaian kerentanan terautentikasi sesuai kewenangan.

### Setiap triwulan
- Lakukan uji pemulihan cadangan.
- Uji prosedur pencabutan dan rotasi kunci.
- Tinjau aturan firewall, DNSSEC, CAA, TLS, CSP, dan kebijakan akses.
- Tinjau pemetaan hostname dan pemilik setiap layanan.

## Tingkat temuan

- **Kritis:** eksploitasi aktif, pengambilalihan domain, kebocoran kunci privat, atau akses administratif tanpa izin. Isolasi segera dan lakukan respons insiden.
- **Tinggi:** kelemahan yang dapat memberi akses data atau kendali layanan secara signifikan. Tahan penerapan sampai diperbaiki atau ada pengecualian risiko tertulis.
- **Sedang:** konfigurasi lemah dengan prasyarat tertentu. Tetapkan pemilik dan tenggat perbaikan.
- **Rendah:** penguatan tambahan dan penyempurnaan. Masukkan ke daftar perbaikan terjadwal.

## Bukti pemeriksaan

Setiap pemeriksaan mencatat tanggal, pelaksana, lingkup, versi konfigurasi, alat/metode, hasil, tingkat temuan, keputusan, dan tautan bukti internal. Jangan mencatat kata sandi, token, kunci privat, kode pemulihan, atau data pribadi yang tidak diperlukan.

## Kriteria penerimaan

Sistem hanya dapat direkomendasikan untuk produksi jika tidak memiliki temuan kritis terbuka, temuan tinggi telah diperbaiki atau mendapat persetujuan risiko formal, pemulihan telah diuji, dan seluruh gerbang aktivasi pada konfigurasi keamanan telah terpenuhi.

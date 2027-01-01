# Arsitektur Protokol PB

## Jalur permintaan
Antarmuka/Klien → **RILEWAY** → Autentikasi dan Otorisasi → PB Router → PB Executor → PB Dispatcher → Layanan → Adapter Data.

## Tanggung jawab RILEWAY
RILEWAY adalah lapisan ingress resmi Protokol PB. Nama komponen ini menggantikan istilah gateway:
- menerima permintaan HTTP melalui Fetch API;
- menerapkan allowlist asal, batas ukuran payload, metode, dan tipe konten;
- menjalankan autentikasi melalui fungsi server-side yang disediakan pemilik backend;
- meneruskan permintaan ke lapisan routing Protokol PB;
- mengembalikan respons JSON dengan status HTTP yang sesuai.

RILEWAY tidak menyimpan rahasia di frontend dan tidak memberi akses langsung UI ke database. Koneksi database harus melalui layanan dan adapter data yang memiliki otorisasi.

## Kompatibilitas
Adapter terdahulu `runtime/adapter.js` tetap dipertahankan. Jalur resmi bernama RILEWAY tersedia melalui `rileway/index.js`, sehingga integrasi lama tidak perlu dihapus atau diputus.

## Pengamanan lintas sistem
Audit, observabilitas, validasi, pembatasan laju, timeout, dan pemulihan merupakan tanggung jawab lintas lapisan. Konfigurasi autentikasi dan daftar asal tepercaya harus ditentukan di backend deployment.

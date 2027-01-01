# Sistem Lokalisasi PlanetBintang .L

Lokasi halaman: `/.L/lokalisasi/`

## Fungsi
- Mendeteksi bahasa peramban, daftar bahasa, zona waktu, dan offset waktu.
- Memperkirakan negara dari zona waktu atau region locale; hasil perkiraan bukan bukti lokasi fisik.
- Menyediakan pilihan negara, bahasa, dan format tanggal.
- Menyimpan preferensi pada localStorage perangkat.
- Memformat tanggal, jam, angka, dan mata uang memakai Intl API.

## Privasi dan ketepatan
Tidak ada pelacakan IP atau GPS otomatis. Zona waktu dapat dibagikan oleh pengguna perangkat dan tidak selalu menunjukkan negara fisik. Geolokasi presisi harus menjadi fitur terpisah dengan izin eksplisit. Jangan menyimpan koordinat atau data sensitif.

## Standar kode
- ISO 639: kode bahasa.
- ISO 3166-1: kode negara.
- BCP 47: tag bahasa-lokasi seperti `id-ID` dan `en-US`.

## API lokal
Objek `window.PBLokalisasi` menyediakan `detect()`, `read()`, `save(preferences)`, dan `clear()`.

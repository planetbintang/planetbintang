# DEWASADQL

## Identitas
Kerangka mesin kueri dan lapisan akses data untuk mengelola skema, tabel, relasi, transaksi, indeks, pencadangan, dan pemulihan.

## Modul inti
- inti: inisialisasi mesin dan konfigurasi koneksi.
- mesin_kueri: parsing, validasi, perencanaan, dan eksekusi kueri.
- basis_data: pembuatan dan pengelolaan basis data.
- tabel: definisi kolom, batasan, dan migrasi skema.
- relasi: kunci utama, kunci asing, dan integritas referensial.
- transaksi: commit, rollback, isolasi, dan penguncian.
- indeks: pembuatan dan pemeliharaan indeks.
- pengguna: identitas basis data dan hak akses.
- pencadangan: ekspor konsisten dan pemeriksaan arsip.
- pemulihan: pemulihan teruji dan validasi integritas.
- adaptor: kompatibilitas MySQL, MariaDB, dan PostgreSQL.

## Kontrak integrasi
DEWASADQL menyediakan antarmuka repositori dan migrasi bagi DEWASANYA. DEWASAWEB dan DEWASAPANEL tidak boleh menyusun kueri mentah di luar lapisan akses data yang tervalidasi.

## Prinsip implementasi
Gunakan kueri berparameter, transaksi untuk perubahan majemuk, migrasi berversi, pencatatan audit, pembatasan hak akses, dan pengujian kompatibilitas tiap mesin basis data. DEWASADQL adalah nama kerangka kerja, bukan klaim bahwa SQL merupakan mesin basis data baru.

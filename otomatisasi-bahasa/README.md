# Mesin Bahasa PlanetBintang

Mesin ini memproses repositori milik `planetbintang` secara terjadwal dan saat dijalankan manual.

## Cara kerja

1. Membaca daftar repositori aktif milik `planetbintang`.
2. Memindai berkas teks yang didukung.
3. Menerjemahkan padanan teks yang tersedia di kamus ke Bahasa Indonesia.
4. Mempertahankan kunci JSON, nama fungsi, variabel, identifier, jalur teknis, dan sintaks program.
5. Membuat satu komit per repositori yang memiliki perubahan.
6. Menyimpan laporan pemrosesan sebagai artefak alur kerja.

## Pengaktifan lintas repositori

Buat rahasia Actions bernama `PLANETBINTANG_TOKEN` pada repositori `ptl` atau pada tingkat organisasi. Token harus memiliki izin baca dan tulis konten untuk setiap repositori sasaran. Tanpa token ini, alur kerja akan berhenti dengan pesan kesalahan yang jelas; token bawaan Actions hanya cukup untuk repositori tempat alur kerja berjalan.

Jalankan alur kerja **Pemrosesan Bahasa Indonesia Lintas Repositori** secara manual, atau biarkan jadwal mingguan menjalankannya.

## Batas keselamatan

- Penerjemahan otomatis saat ini berbasis kamus, bukan penerjemah bahasa umum berbasis kecerdasan buatan. Kalimat yang tidak tercakup kamus tidak otomatis diterjemahkan.
- Nama folder dan nama berkas tidak diganti otomatis karena dapat memutus impor, tautan, jalur API, alur kerja, dan rujukan sistem. Perubahan nama harus melalui pemetaan jalur dan pemeriksaan benturan serta rujukan terlebih dahulu.
- Berkas biner, dependensi vendor, hasil pembangunan, dan direktori cache dilewati.
- Kunci JSON dan identifier kode dipertahankan agar kompatibilitas sistem tetap terjaga.
- Periksa laporan dan uji setiap repositori setelah pemrosesan.

Tambahkan padanan baru ke daftar `kamus` pada `mesin-bahasa.mjs` setelah memastikan konteks terjemahannya benar.

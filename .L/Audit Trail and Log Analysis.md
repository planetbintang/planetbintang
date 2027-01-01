# Audit Trail and Log Analysis Interface

Antarmuka audit dan analisis log berbasis HTML, CSS, dan JavaScript mandiri. Buka `./Audit Trail and Log Analysis.html` untuk menjalankan dashboard.

## Menu utama
- **Logs** — ringkasan peristiwa, detail event terpilih, volume, dan anomali.
- **Events** — tabel eksplorasi event dengan pencarian.
- **Searches** — pencarian teks, menjalankan query, dan menyimpan pencarian.
- **Correlations** — pengelompokan event berdasarkan user, source IP, atau sumber log.
- **Alerts** — membuat, mengaktifkan, dan menonaktifkan aturan alert.
- **Retention** — mengatur masa retensi dan tindakan saat data kedaluwarsa.
- **Archives** — membuat snapshot arsip dan mengekspor arsip.
- **Analytics** — ringkasan distribusi severity dan sumber event.
- **Reports** — membuat laporan CSV atau JSON.
- **Settings** — preferensi tampilan, timezone, refresh, dan reset demo.

## Panel samping
**Log Sources:** Firewall, IDS, Servers, Applications, Databases.

**Search & Alert Controls:** date range, severity, source, user, keyword, saved searches, serta toggle alert rules.

## Fitur
- Filter gabungan dan pencarian event.
- Detail event: timestamp, source IP, destination, user, action, severity, full log entry, dan correlation ID.
- Ekspor log CSV, laporan JSON, dan arsip JSON.
- Penyimpanan preferensi, saved searches, aturan alert, retensi, dan arsip melalui `localStorage`.
- Tata letak responsif untuk desktop dan perangkat seluler.
- Navigasi internal menggunakan path relatif `./` untuk halaman lain dalam direktori `.L`.

## Data dan batas integrasi
Halaman ini merupakan demo frontend mandiri dengan data contoh. Tidak ada koneksi SIEM, collector, API, autentikasi, atau penyimpanan server yang dikonfigurasi. Angka ringkasan pada tampilan adalah ilustrasi; fungsi browser bekerja terhadap dataset contoh dan data lokal browser. Hubungkan endpoint/backend organisasi sebelum dipakai untuk audit operasional.

## Privasi
Data yang dibuat di antarmuka disimpan di browser pengguna. Tombol **Reset demo data** menghapus kunci penyimpanan lokal yang digunakan halaman ini.

# Search & Indexing Settings

Halaman konfigurasi pencarian dan pengindeksan untuk proyek **planetbintang**.

- **HTML:** `Search-Indexing-Settings.html`
- **Path:** `.L/Search-Indexing-Settings.html`
- **Navigasi relatif:** `./`
- **Implementasi:** HTML, CSS, dan JavaScript dalam satu file; tidak memerlukan library eksternal.

## Menu

1. **Full-Text Search** — pemilihan search engine dan index, auto-index, frekuensi re-index, autocomplete mode, minimum karakter, timeout, dan field yang diindeks.
2. **Filters** — pilihan filter, operator, batas filter aktif, dan ekspresi filter.
3. **Autocomplete** — status autocomplete, minimum karakter, jumlah saran, debounce, histori, dan popular queries.
4. **Synonyms** — tambah, edit, dan hapus pasangan term dan sinonim.
5. **Ranking** — bobot sinyal ranking dan strategi pengurutan.
6. **Facets** — pemilihan facet, jumlah nilai maksimum, urutan, dan mode tampilan.
7. **Analytics** — ringkasan query populer, zero-result, response time, dan ekspor CSV demo.
8. **Crawlers** — status crawler, frekuensi, kedalaman, delay, URL allowlist/denylist, robots.txt, dan canonical URL.
9. **Indexes** — daftar index, pembuatan index, dan penghapusan index dari konfigurasi lokal.
10. **Stemming** — mode stemming, bahasa, stop words, dan kamus khusus.
11. **Suggestions** — sumber saran, jumlah maksimum, daftar frasa, personalisasi, dan trending queries.
12. **Relevance** — minimum relevance score, boost exact match/title/freshness/popularity, fuzzy matching, dan personalisasi.

## Interaksi yang tersedia

- Tab berpindah tanpa reload halaman.
- Form pengaturan dapat diubah dan disimpan ke `localStorage` browser melalui tombol **Save Settings**.
- Sinonim dapat ditambah, diedit, dan dihapus.
- Ranking weights dapat disesuaikan.
- Index dapat ditambah dan dihapus dari daftar konfigurasi lokal.
- **Test Search** memvalidasi query dan menampilkan ringkasan konfigurasi demo.
- **Rebuild Index** menjalankan konfirmasi dan status simulasi.
- **Optimize** menerapkan preset timeout demo.
- Analytics demo dapat diekspor sebagai CSV.

## Integrasi backend

Antarmuka ini menyediakan lapisan presentasi dan interaksi sisi browser. Agar pencarian, crawling, indexing, analytics, rebuild, dan optimasi benar-benar berjalan pada infrastruktur, hubungkan handler UI dengan API backend yang sesuai.

Contoh kontrak endpoint yang dapat diimplementasikan:

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `./api/search/config` | Membaca konfigurasi |
| PUT | `./api/search/config` | Menyimpan konfigurasi |
| POST | `./api/search/query` | Menjalankan pencarian |
| POST | `./api/search/reindex` | Memulai re-index |
| POST | `./api/search/optimize` | Optimasi index |
| GET | `./api/search/analytics` | Membaca analitik |
| GET/POST/DELETE | `./api/search/indexes` | Mengelola index |

Endpoint tersebut adalah rancangan integrasi, bukan layanan yang otomatis tersedia. Jangan menaruh kredensial provider di JavaScript sisi klien; gunakan backend/proxy yang aman.

## Menjalankan

Buka `Search-Indexing-Settings.html` melalui web server proyek. Tautan **Kembali ke menu** menggunakan path relatif `./`. Konfigurasi demo tersimpan pada browser/perangkat yang digunakan dan tidak otomatis tersinkron ke server.

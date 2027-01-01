# Regex Builder & Management Center

Aplikasi regex berbasis browser, mengikuti struktur menu pada desain.

## File
- `Regex Builder.html`: aplikasi mandiri berisi HTML, CSS, dan JavaScript.
- Navigasi tab internal memakai hash; halaman lain pada situs dapat ditautkan memakai path relatif `./Nama Menu.html`.

## Menu dan fungsi
1. **Patterns** — editor regex, nama, kategori, deskripsi, simpan dan hapus pola.
2. **Groups** — analisis jenis dan posisi group.
3. **Captures** — inspeksi capture group dari teks masukan.
4. **Lookahead** — referensi positive/negative lookahead dan lookbehind.
5. **Quantifiers** — referensi quantifier greedy dan lazy, dengan tombol insert.
6. **Flags** — kontrol g, i, m, s, u, y.
7. **Testing** — jalankan regex, highlight hasil, indeks dan capture.
8. **Library** — pencarian dan filter pola tersimpan, load, delete.
9. **Templates** — Email, URL, Phone, Date, IPv4, Hex Color, Username, HTML Tags.
10. **History** — riwayat pengujian dan load pola sebelumnya.
11. **Export** — JSON, TXT, JavaScript, Python; download dan copy.
12. **Settings** — theme, default sample, backup dan restore JSON.

## Cara pakai
1. Masukkan pola pada Regex Configuration.
2. Aktifkan flags yang dibutuhkan.
3. Masukkan teks pada menu Testing lalu klik Run Test.
4. Simpan pola untuk memasukkannya ke Library.
5. Gunakan Templates sebagai pola awal.
6. Export untuk mengunduh konfigurasi.

## Data dan kompatibilitas
- Library, history, jumlah test, dan settings tersimpan pada `localStorage` browser.
- Backup dan restore menggunakan JSON.
- Engine memakai JavaScript `RegExp`; sintaks khusus PCRE/Python tidak seluruhnya kompatibel.
- Halaman statis dan dapat dihosting pada GitHub Pages tanpa backend.
- Semua aset CSS/JS disertakan di HTML agar dapat berdiri sendiri.

## Integrasi path
File ditempatkan di `.L/Regex Builder.html`. Untuk menu lain di folder yang sama, gunakan tautan relatif seperti `./Patterns.html` atau `./Nama Menu.html`.

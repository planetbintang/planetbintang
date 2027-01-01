# |√| PUSAT SISTEM planetbintang

Pusat sistem ini mengelola struktur folder menu inti, bagian menu, subsubmenu, dokumentasi, dan halaman WebView.

## Hirarki folder

- `PB_SISTEM/` merupakan pusat dokumentasi dan kendali sistem.
- Setiap menu inti mempunyai satu folder utama.
- Setiap bagian menu mempunyai folder turunan.
- Setiap subsubmenu mempunyai folder turunan tersendiri.
- Setiap folder halaman mempunyai satu berkas HTML dan satu berkas CSS.

## Penanda

- `|√|` menandakan pusat sistem dan pusat dokumentasi.
- `|√` menandakan folder, halaman, dan subsubmenu turunan.

## Isi setiap halaman

- Navigasi atas berisi daftar seluruh menu inti.
- Pohon folder menampilkan konteks menu dan bagian terkait.
- Bilah pencarian menyediakan pencarian web.
- Bilah alamat membuka alamat web pada area WebView.
- Bagian dokumentasi menampilkan identitas dan jalur folder.

## Pola nama

Nama folder memakai huruf kapital, angka, dan pemisah garis bawah. Berkas HTML dan CSS memakai awalan `PB_` sesuai nama folder.

## Pemeliharaan

Jangan menghapus folder atau berkas yang sudah ada tanpa pemeriksaan. Tambahkan menu baru pada data pusat `PB_PUSAT_SISTEM.js` dan perbarui struktur foldernya.

## Catatan WebView

Sebagian situs eksternal menolak ditampilkan di dalam iframe melalui kebijakan keamanan situs. Jika terjadi, buka alamat tersebut pada tab peramban.

## Integrasi

- √ Dokumentasi sistem aktif dan terpelihara.
- √ Dokumentasi sistem aktif dan terpelihara.
- √ Dokumentasi sistem aktif dan terpelihara.
- √ Dokumentasi sistem aktif dan terpelihara.
- √ Dokumentasi sistem aktif dan terpelihara.
- √ Dokumentasi sistem aktif dan terpelihara.
- √ Dokumentasi sistem aktif dan terpelihara.
- √ Dokumentasi sistem aktif dan terpelihara.
- √ Dokumentasi sistem aktif dan terpelihara.
- √ Dokumentasi sistem aktif dan terpelihara.
- √ Dokumentasi sistem aktif dan terpelihara.
Halaman utama planetbintang menautkan menu inti ke folder pada pusat sistem. Semua halaman turunan menggunakan lembar gaya dan kendali pusat yang sama.

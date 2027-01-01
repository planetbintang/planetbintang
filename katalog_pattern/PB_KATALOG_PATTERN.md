# √ KATALOG KOMPONEN PATTERN

## Identitas
- Sistem: planetbintang
- Repositori: planetbintang/pb_
- Cabang: io
- Modul: katalog_pattern
- Pusat: PB INTI √
- Bahasa antarmuka: Bahasa Indonesia

## Tujuan
Folder ini menyimpan pustaka komponen pola visual yang dapat digunakan ulang pada halaman PB INTI, File Manager, dan aplikasi web statis. Modul dibuat terpisah agar aset inti yang telah ada tetap terjaga.

## Daftar berkas
| Berkas | Fungsi |
|---|---|
| PB_KOMPONEN_PATTERN.html | Halaman katalog dan pratinjau |
| PB_KOMPONEN_PATTERN.css | Bentuk, warna, kisi, dan tata letak |
| PB_KOMPONEN_PATTERN.js | Pemilihan, pencarian, dan pengaturan pola |
| PB_KATALOG_PATTERN.md | Dokumentasi modul |

## Komponen pola
1. Garis sejajar
2. Garis silang
3. Kisi kotak
4. Titik teratur
5. Lingkaran
6. Segitiga
7. Persegi
8. Belah ketupat
9. Gelombang
10. Simbol inti √

## Cara penggunaan
1. Buka halaman utama PB INTI.
2. Pilih menu Pola.
3. Gunakan tautan Katalog Komponen Pattern.
4. Pilih komponen untuk melihat pratinjau.
5. Atur warna dan ukuran pola.
6. Gunakan tombol atur ulang untuk mengembalikan tampilan awal.

## Integrasi
- Halaman memakai lembar gaya dan pengendali yang berada di folder yang sama.
- Tautan kembali mengarah ke halaman utama satu tingkat di atas.
- Tidak memerlukan pustaka eksternal.
- Tidak mengirim data ke layanan pihak ketiga.
- Tidak mengubah basis data File Manager.

## Standar pemeliharaan
- Pertahankan berkas lama dan riwayat repositori.
- Gunakan garis bawah sebagai pemisah kata pada nama berkas.
- Gunakan Bahasa Indonesia untuk label dan dokumentasi.
- Tambahkan komponen baru tanpa menghapus komponen yang telah tersedia.
- Uji tampilan pada layar telepon dan komputer.
- Periksa jalur relatif sebelum penerbitan.
- Jangan menyimpan token, kata sandi, atau rahasia pada berkas publik.
- Jangan menambahkan GitHub Actions, Workflow, atau Copilot.

## Batas operasional
Katalog ini merupakan antarmuka sisi klien. Komponen tidak mengaktifkan server, autentikasi GitHub, penyimpanan jarak jauh, atau sinkronisasi otomatis. Penerbitan halaman mengikuti konfigurasi hosting repositori yang sudah ditetapkan.

## Riwayat pengembangan
- Pembuatan katalog komponen pola terpisah.
- Penambahan pratinjau dan penyaring komponen.
- Penambahan pengaturan warna dan ukuran.
- Integrasi tautan dari halaman pusat PB INTI.

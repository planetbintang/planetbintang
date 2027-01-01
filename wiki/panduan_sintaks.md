# Bahasa Sintaks WIKIA PlanetBintang

WIKIA adalah format penulisan mandiri untuk menyusun halaman pengetahuan, dokumentasi sistem, dan dokumen terstruktur. Parser awal tersedia pada `pusat_ai.js` dan halaman penyunting pada `pusat_ai.html`.

## Perintah inti

| Perintah | Kegunaan |
| --- | --- |
| `@halaman "Judul"` | Menetapkan judul halaman. |
| `#bagian "Nama"` | Membuat judul bagian. |
| `::isi Teks` | Menambahkan paragraf. |
| `@tabel` | Memulai tabel dengan baris berpemisah tanda pipa. |
| `->tautan "Judul" "./alamat"` | Membuat tautan internal atau HTTPS. |
| `@gambar "https://alamat/gambar.png" "Keterangan"` | Menambahkan gambar. |
| `@ponsel responsif` | Menandai dukungan tata letak ponsel. |
| `@desktop responsif` | Menandai dukungan tata letak desktop. |
| `@ai "Instruksi"` | Menyimpan instruksi untuk asisten AI. |
| `@riwayat` | Menandai tempat riwayat revisi. |

## Contoh dokumen

```text
@halaman "Arsitektur PlanetBintang"
#bagian "Sistem Inti"
::isi Sistem inti mengelola runtime, penyimpanan, dan antarmuka.

#bagian "Komponen"
@tabel
| Nama | Fungsi | Status |
| REIC | Mesin runtime | Aktif |
| AIREBER | Pengelolaan data AI | Terhubung |

->tautan "Beranda Wiki" "./"
@ponsel responsif
@desktop responsif
@riwayat
```

## Penyimpanan dan batas integrasi

Tombol Simpan Lokal menyimpan draf pada penyimpanan lokal peramban. Unduh Dokumen menghasilkan berkas teks. Penyusunan instruksi AI dapat dilakukan tanpa kunci API. Tombol Hubungi Layanan AI memerlukan endpoint server `/api/ai/generate` yang belum disediakan oleh GitHub Pages statis.

Jangan memasukkan kata sandi, token, kunci API, atau data pribadi ke dokumen. Sintaks dan parser ini adalah implementasi awal khusus PlanetBintang, bukan standar yang telah disahkan pihak eksternal.

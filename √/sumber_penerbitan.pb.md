# SUMBER PENERBITAN SISTEM PUSAT PLANETBINTANG

Repositori: `planetbintang/pb.planetbintang`
Cabang: `io`

## Pilihan sumber

| Label | Direktori sumber | Peran |
|---|---|---|
| `/(root)` | `/` | Sumber akar standar GitHub Pages |
| `/(docs)` | `/docs` | Sumber dokumentasi standar GitHub Pages |
| `/(√)` | `/√/` | Akar Sistem Pusat PlanetBintang |
| `/(√PB)` | `/√PB/` | Antarmuka publik utama √PB |

## Integrasi lintas lapisan

- `√/pusat_sistem.json` menjadi registri pusat.
- `√/pengarah_pusat.js` menerjemahkan label sumber dan protokol `pb://`.
- `√/index.html` menjadi titik masuk Sistem Pusat.
- `√PB/index.html` menjadi antarmuka publik √PB.
- `planetbintang-config.js` dan jembatannya menyebarkan pilihan sumber pada konfigurasi aplikasi.
- Root Bus memuat pengarah pusat pada halaman yang berada dalam lingkup pekerja layanan.
- Pengujian sumber berada di `tests/pemeriksaan_sumber_pusat.js`.

## Batas penerbitan

GitHub Pages standar hanya menyediakan akar repositori atau `/docs` pada cabang terpilih. Label `/(√)` dan `/(√PB)` adalah sumber khusus pada tingkat sistem PlanetBintang, bukan pilihan native GitHub Pages. Penerbitan aktual kedua sumber khusus memerlukan peladen atau gerbang khusus yang menyajikan direktori terpilih.

Tidak membuat GitHub Actions. Jangan menghapus atau menimpa berkas lama. Jangan mengisi alamat IP, token, sertifikat, atau rahasia tanpa data produksi yang sah.

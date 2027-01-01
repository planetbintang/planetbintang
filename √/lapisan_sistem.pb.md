# PENERAPAN SISTEM PUSAT PADA SELURUH LAPISAN

Repositori: `planetbintang/pb.planetbintang`
Cabang: `io`
Akar kendali: `√/`
Protokol: `pb://`

## Empat sumber yang dikelola

| Sumber | Tujuan | Dukungan |
|---|---|---|
| `/(root)` | Akar repositori | Sumber standar GitHub Pages |
| `/(docs)` | Dokumentasi | Sumber standar GitHub Pages |
| `/(√)` | Sistem Pusat PlanetBintang | Sumber khusus melalui pengarah pusat |
| `/(√PB)` | Antarmuka publik √PB | Sumber khusus melalui pengarah pusat |

Pengarah pusat menerjemahkan label sumber dan alamat `pb://` menjadi jalur dalam akar repositori. Sumber standar tetap tersedia dan tidak ditimpa.

## Lapisan yang diintegrasikan

1. Penerbitan: registri pusat menetapkan sumber akar, dokumentasi, sistem pusat, dan antarmuka.
2. Antarmuka: halaman akar, `√/index.html`, dan `√PB/index.html` mengenali pengarah pusat.
3. Konfigurasi: `planetbintang-config.js` menyimpan pilihan sumber pusat; jembatan konfigurasi menyebarkan status ke atribut dokumen.
4. Runtime: pemuat Root Bus mengambil pengarah pusat setelah runtime universal siap.
5. Protokol: `pb://home`, `pb://pebe`, `pb://system`, dan `pb://docs` diarahkan ke sumber terkait.
6. Keamanan: jalur traversal, garis miring terbalik, dan alamat lintas asal ditolak.
7. Data: `pusat_sistem.json` menjadi registri sumber, fungsi direktori, dan peta lapisan.
8. Akun: konfigurasi sumber berada pada ruang konfigurasi sistem; rahasia dan token tidak dimasukkan ke berkas publik.
9. Penyimpanan: direktori `storage/` dan `data/` tetap menjadi lapisan penyimpanan terpisah.
10. Pengujian: pemeriksaan otomatis memvalidasi empat sumber dan penolakan jalur traversal.
11. Dokumentasi: peta integrasi dan batasan penerbitan dicatat di direktori pusat.

## Ketentuan penerapan

- Berkas dan fitur lama dipertahankan.
- Tidak membuat atau menjalankan GitHub Actions.
- Tidak mengklaim `/(√)` atau `/(√PB)` sebagai pilihan native pada pengaturan GitHub Pages.
- GitHub Pages standar tetap hanya menerima akar repositori atau `/docs` sebagai sumber cabang.
- Penerbitan khusus membutuhkan peladen, gerbang, atau proses salin terkelola yang memiliki izin dan infrastruktur aktif.
- Perubahan konfigurasi DNS, TLS, dan peladen tidak dilakukan tanpa akses dan data produksi yang sah.

## Pemeriksaan

Jalankan `node tests/pemeriksaan_sumber_pusat.js` pada lingkungan Node.js. Pemeriksaan ini memastikan pemetaan empat sumber, alias protokol, dan penolakan traversal.


## Kontrak operasional 16 direktori

Setiap direktori pusat mempunyai `kontrak_lapisan.json`. Pengarah pusat membaca kontrak ini melalui `periksaLapisan()`, dan halaman `√/index.html` menampilkan hasil keterjangkauan berkas kontrak.

| Direktori | Peran operasional |
|---|---|
| `github.com/` | Sumber kode dan integrasi repositori |
| `√PB/` | Antarmuka layanan dan portal publik |
| `acct/` | Akun, sesi, peran, dan identitas |
| `sys/` | Kendali, kebijakan, dan layanan inti |
| `storage/` | Penyimpanan berkas dan metadata |
| `arsip_dokumentasi/` | Arsip dan riwayat dokumentasi |
| `aset/` | Inventaris aset digital |
| `data/` | Data operasional |
| `dokumentasi/` | Dokumentasi teknis dan operasional |
| `dokumentasi_planetbintang/` | Dokumentasi ekosistem PlanetBintang |
| `gambar/` | Media visual |
| `gambar_vektor_dokumentasi/` | Ilustrasi vektor dokumentasi |
| `planetbintang/` | Komponen dan layanan utama |
| `re_/` | Mesin REIC dan runtime |
| `tests/` | Pengujian dan validasi |
| `putihbiru/` | Layanan identitas Putih Biru |

Status awal kontrak adalah `terdaftar_belum_terverifikasi`. Pemeriksaan halaman hanya membuktikan berkas kontrak dapat dibaca melalui host web. Status itu tidak membuktikan layanan backend, basis data server, akun, izin operasi tulis, DNS, atau TLS produksi telah aktif.

## Batas integrasi produksi

- Autentikasi dan sesi harus dilayani backend HTTPS; token tidak boleh ditanam pada kode klien atau repositori.
- Penyimpanan browser REICDB hanya penyimpanan lokal peramban, bukan basis data bersama.
- Operasi tulis lintas repositori harus melewati backend dengan autentikasi, otorisasi, validasi masukan, dan audit.
- DNS, sertifikat TLS, dan reverse proxy hanya dapat diaktifkan pada infrastruktur yang dikelola dan diverifikasi.
- Runtime Root Bus mempertahankan kode lama dan membatasi pemuatan jalur ke akar proyek.


## Penghubung pemeriksaan lapisan

Berkas `√/integrasi_seluruh_lapisan.js` dimuat oleh `root_bus_aeea/pemuat_root.js` setelah runtime dan pengarah pusat tersedia. Halaman pusat `√/index.html` juga memuat pemeriksa tersebut secara langsung.

Pemeriksa menguji keterjangkauan berkas sumber untuk 13 lapisan: identitas/protokol, mesin inti, antarmuka, layanan belakang, runtime, data, penyimpanan, keamanan, API/integrasi, pemantauan, dokumentasi, pengujian, dan penerbitan. Hasil dicatat pada `window.PB.hasilIntegrasiLapisan`, atribut `data-pb-lapisan`, dan peristiwa `planetbintang:integrasi-lapisan-selesai`.

Status `AKTIF` hanya berarti berkas sumber dapat dijangkau dari halaman yang menjalankan pemeriksaan. Status `TERTUNDA` berarti berkas tersedia tetapi layanan backend, API, basis data, atau penyimpanan produksi belum diverifikasi. Pemeriksaan berkas statis tidak membuktikan layanan produksi, autentikasi, DNS, TLS, maupun penerbitan domain telah aktif.

Pengujian kontrak daftar lapisan tersedia pada `tests/pemeriksaan_lapisan_sistem.js`. Pengujian ini perlu dijalankan dalam peramban setelah penghubung dimuat.


## Alias akar dan direktori pusat

Tiga titik masuk akar telah disediakan sebagai saudara direktori `√PB/`:

- `acct/` menuju lapisan pusat `√/acct/` untuk identitas, sesi, dan peran.
- `sys/` menuju lapisan pusat `√/sys/` untuk kendali dan pemantauan.
- `storage/` menuju lapisan pusat `√/storage/` untuk penyimpanan dan metadata.

Masing-masing memiliki `index.html` dan `identitas_direktori.pb`. Halaman tersebut adalah titik masuk dan penjelasan status, bukan bukti bahwa autentikasi, kendali produksi, atau penyimpanan pusat telah aktif.

## Pendaftaran runtime

`√/pengarah_pusat.js` membaca `√/pusat_sistem.json`, mendaftarkan 16 direktori pusat ke runtime atau Root Bus jika tersedia, dan menerbitkan peristiwa `planetbintang:direktori-pusat-siap`. Mesin inti `penghubung_keseluruhan.js` juga mendaftarkan 16 direktori tersebut serta tiga alias akar ke registri sistem. Seluruhnya berstatus `TERSEDIA` sampai pemeriksaan fungsi masing-masing berhasil.

Lapisan teknis mencakup penerbitan, antarmuka, konfigurasi, runtime, protokol, keamanan, data dan penyimpanan, akun dan akses, pengujian, dokumentasi, layanan belakang, integrasi aplikasi, pemantauan, runtime pusat, dan titik integrasi AI.


## Pemeriksaan komponen runtime

Pengintegrasi `√/integrasi_seluruh_lapisan.js` memeriksa 18 komponen yang mencakup identitas, mesin inti, antarmuka, layanan belakang, runtime, data, penyimpanan, keamanan, API, pemantauan, dokumentasi, pengujian, penerbitan, konfigurasi, akun, integrasi aplikasi, pengarah pusat, dan titik integrasi AI. Komponen yang memerlukan layanan produksi ditandai `TERTUNDA`; ketersediaan berkas tidak dianggap sebagai bukti layanan backend aktif.

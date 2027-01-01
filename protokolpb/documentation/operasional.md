# Operasional Protokol PB/1.0
## Pemeriksaan langsung tanpa workflow
Gunakan Node.js 18+ dari root repositori:
```sh
node protokolpb/tests/selftest.mjs
```
Pemeriksaan menguji resolusi namespace, rute internal dan web, rute nonaktif, namespace tak dikenal, traversal path, penolakan skema asing, validasi konfigurasi, dan redaksi rahasia.
## Resolver
Impor `resolvePBURI` dari `runtime/router.js`, berikan registry tepercaya dan URL dasar situs. Resolver hanya menerima `pb://`; namespace harus terdaftar dan aktif. Tujuan web wajib HTTPS; rute internal tetap pada origin aplikasi.
## Batas operasional
GitHub Pages dapat menyelesaikan navigasi browser, tetapi bukan database, autentikasi server, DNS, proxy jaringan, atau socket. Fitur tersebut memerlukan backend HTTPS terpisah. Tes browser/lokal tidak membuktikan backend produksi aktif.
## Perubahan
Penambahan bersifat aditif: file dan konfigurasi lama tidak dihapus atau diganti. Perubahan langsung pada branch `io`, tanpa GitHub Actions atau workflow.

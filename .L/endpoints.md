# Endpoints — Planetbintang EDR

Inventaris perangkat, status proteksi, pemindaian, dan isolasi endpoint.

## Akses
- Halaman: [Endpoints](./endpoints.html)
- Navigasi menggunakan tautan relatif `./` ke sembilan menu EDR.
- Data bersama disimpan pada `localStorage` dengan kunci `pb-edr-v1`, sehingga perubahan pada satu menu terlihat pada menu lain di browser yang sama.

## Fungsi
- Melihat inventaris endpoint, alamat IP, OS, pengguna, status proteksi, pemindaian terakhir, dan jumlah ancaman.
- Mencari dan memfilter perangkat; menambahkan endpoint; membuka detail pohon proses, koneksi jaringan, modifikasi file, dan registry.
- Menjalankan simulasi scan serta menginisiasi isolasi endpoint.

## Integrasi dan batasan keamanan
Implementasi ini merupakan frontend statis/demo. Tombol scan, isolate, release, block, policy, dan resolve memperbarui data simulasi pada browser; tindakan tersebut **tidak** mengirim perintah ke perangkat sungguhan. Telemetri endpoint real-time, agent EDR, autentikasi, otorisasi, isolasi jaringan aktual, threat feed, dan penyimpanan terpusat membutuhkan backend/API yang aman. Jangan memasukkan data insiden rahasia ke demo ini.

## Penggunaan
Buka file HTML melalui GitHub Pages atau server statis. Semua halaman menggunakan CSS dan JavaScript tertanam, tanpa dependensi build eksternal.
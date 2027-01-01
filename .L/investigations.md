# Investigations — Planetbintang EDR

Kasus investigasi, penanggung jawab, bukti, dan proses tindak lanjut.

## Akses
- Halaman: [Investigations](./investigations.html)
- Navigasi menggunakan tautan relatif `./` ke sembilan menu EDR.
- Data bersama disimpan pada `localStorage` dengan kunci `pb-edr-v1`, sehingga perubahan pada satu menu terlihat pada menu lain di browser yang sama.

## Fungsi
- Membuat kasus investigasi dari deteksi atau secara manual.
- Memperbarui status kasus dan meninjau ringkasan bukti proses, jaringan, file, dan registry.
- Menyimpan pemilik, prioritas, dan waktu pembaruan kasus.

## Integrasi dan batasan keamanan
Implementasi ini merupakan frontend statis/demo. Tombol scan, isolate, release, block, policy, dan resolve memperbarui data simulasi pada browser; tindakan tersebut **tidak** mengirim perintah ke perangkat sungguhan. Telemetri endpoint real-time, agent EDR, autentikasi, otorisasi, isolasi jaringan aktual, threat feed, dan penyimpanan terpusat membutuhkan backend/API yang aman. Jangan memasukkan data insiden rahasia ke demo ini.

## Penggunaan
Buka file HTML melalui GitHub Pages atau server statis. Semua halaman menggunakan CSS dan JavaScript tertanam, tanpa dependensi build eksternal.
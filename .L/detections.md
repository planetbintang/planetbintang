# Detections — Planetbintang EDR

Antrean deteksi, tingkat keparahan, MITRE ATT&CK, dan triase alert.

## Akses
- Halaman: [Detections](./detections.html)
- Navigasi menggunakan tautan relatif `./` ke sembilan menu EDR.
- Data bersama disimpan pada `localStorage` dengan kunci `pb-edr-v1`, sehingga perubahan pada satu menu terlihat pada menu lain di browser yang sama.

## Fungsi
- Menampilkan deteksi berdasarkan severity, endpoint, waktu, status, dan MITRE ATT&CK technique.
- Menambahkan alert, memulai investigasi, dan menyelesaikan deteksi.
- Perubahan status tersimpan bersama dan tampil pada halaman terkait.

## Integrasi dan batasan keamanan
Implementasi ini merupakan frontend statis/demo. Tombol scan, isolate, release, block, policy, dan resolve memperbarui data simulasi pada browser; tindakan tersebut **tidak** mengirim perintah ke perangkat sungguhan. Telemetri endpoint real-time, agent EDR, autentikasi, otorisasi, isolasi jaringan aktual, threat feed, dan penyimpanan terpusat membutuhkan backend/API yang aman. Jangan memasukkan data insiden rahasia ke demo ini.

## Penggunaan
Buka file HTML melalui GitHub Pages atau server statis. Semua halaman menggunakan CSS dan JavaScript tertanam, tanpa dependensi build eksternal.
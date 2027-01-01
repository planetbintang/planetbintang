# Analytics — Planetbintang EDR

Analitik deteksi, tren ancaman, endpoint terlindungi, dan ringkasan operasional.

## Fitur
- Navigasi relatif `./` ke seluruh sembilan menu EDR.
- Data bersama menggunakan `localStorage` (`pb-edr-v1`) agar perubahan antarmenu terlihat di browser yang sama.
- Fungsi halaman mencakup pengelolaan, pencarian, perubahan status, ringkasan, dan ekspor sesuai menu.

## Integrasi dan batasan
Frontend statis ini adalah simulasi. Perintah scan/isolate/release/block dan penerapan policy hanya mengubah data lokal; tidak mengendalikan endpoint sungguhan. Telemetri real-time, agent, autentikasi, otorisasi, dan enforcement memerlukan backend/API EDR yang aman. Jangan masukkan data rahasia.

## Menjalankan
Buka [Analytics](./analytics.html) melalui GitHub Pages atau server statis. CSS dan JavaScript tertanam di file HTML.
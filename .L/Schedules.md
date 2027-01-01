# Schedules — Vulnerability Assessment Scanner

Modul **Schedules** untuk `planetbintang/pencarianutama`.

## Fitur
- Pembuatan jadwal assessment, target yang diotorisasi, frekuensi, tanggal berikutnya, dan kontrol aktif/nonaktif.
- Navigasi sembilan menu menggunakan tautan relatif `./NamaMenu.html`.
- HTML, CSS, dan JavaScript terintegrasi di file `Schedules.html`.
- Data demo disimpan pada `localStorage` browser.

## Integrasi
Letakkan file di folder `.L/`. Buka dari menu lain menggunakan `./Schedules.html`. Tidak memerlukan library eksternal atau build step.

## Batasan dan keamanan
- Pemindaian bersifat simulasi frontend, tidak mengirim paket jaringan atau memindai host.
- Gunakan hanya aset yang dimiliki atau telah mendapat izin tertulis.
- Data browser bukan database bersama. Integrasikan API/backend dan autentikasi untuk produksi.
- Jangan simpan password/token produksi di localStorage.
- Checklist compliance merupakan ilustrasi, bukan audit atau sertifikasi resmi.

## Deployment
Repository: `planetbintang/pencarianutama`  
Branch: `io`  
Folder: `.L/`

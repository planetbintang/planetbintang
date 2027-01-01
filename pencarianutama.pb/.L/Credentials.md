# Credentials — Vulnerability Assessment Scanner

Modul **Credentials** untuk `planetbintang/pencarianutama`.

## Fitur
- Pengelolaan label kredensial demo; rahasia tidak disimpan. Gunakan secrets vault untuk kredensial produksi.
- Navigasi sembilan menu menggunakan tautan relatif `./NamaMenu.html`.
- HTML, CSS, dan JavaScript terintegrasi di file `Credentials.html`.
- Data demo disimpan pada `localStorage` browser.

## Integrasi
Letakkan file di folder `.L/`. Buka dari menu lain menggunakan `./Credentials.html`. Tidak memerlukan library eksternal atau build step.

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

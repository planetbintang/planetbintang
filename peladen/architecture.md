# Arsitektur VendorDomain Workspace

## Arsitektur berjalan

VendorDomain adalah situs statis HTML/CSS/JavaScript di dalam repo PlanetBintang. `vendordomain/index.html` menjadi shell navigasi dan layar kerja. Direktori `vendordomain/features/index.json` menyimpan registry campuran: 500 fitur browser (ID 001–500) serta 25 modul engine REIC (ID 501–525). Halaman browser memiliki sumber `.reic` pada `features/pages/feature-NNN/index.reic`, sebagian legacy page `.html` pada `pages/`, serta modul 401–500 pada `advanced-center/`. Renderer interaktif bersama adalah `features/feature-runtime.js`.

## Keluaran dan navigasi

`features/build-feature-pages.mjs` membangun keluaran statis yang diperlukan dari sumber REIC, memperbaiki hanya route yang benar-benar tidak memiliki output, mempertahankan halaman khusus yang sudah ada, lalu memeriksa seluruh 500 rute browser. Katalog menjadi `features/index.html`; semua fitur memperoleh `/features/pages/feature-NNN/index.html` yang dapat diakses langsung. `.reic` tetap sumber untuk halaman runtime; keluaran HTML dikomit agar branch Pages `io` dapat melayani file statis.

Shell memakai iframe satu layar penuh. Dokumen fitur menetapkan `100dvh`, mempertahankan header, dan menggulir konten di area utama. `feature-workspace.css` memberi token dan komponen KetikLab pada katalog, halaman legacy, runtime, dan advanced center. Ia tidak memindahkan/menulis file ke repositori dari browser; ekspor, penyimpanan lokal, dan integrasi server tetap dibedakan.

## Arah desain

**Aksen KetikLab / retro-modern**: biru `#2161e8` sebagai aksen tindakan dan header, kuning `#ffd942` sebagai permukaan tombol/badge, tinta navy `#15244b`, serta panel putih hangat. Kartu memiliki outline tegas, sudut membulat, dan hard offset shadow. Hierarki tetap bersih; konten operasional lebih dominan daripada dekorasi. Mobile memakai layout satu kolom dan kontrol selebar kontainer.

## Batas integrasi

Penyimpanan browser adalah lokal-perangkat; backend multi-tenant, DNS/registrar, pembayaran, autentikasi, serta API eksternal hanya ditandai aktif sesudah pemeriksaan aktual. UI tidak menampilkan path code sebagai lokasi penyimpanan fisik atau menyamakan konfigurasi kredensial dengan koneksi berhasil.

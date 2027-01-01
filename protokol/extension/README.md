# PB URI Browser and OS Handler

Handler web yang dipakai saat ini adalah PWA manifest di `../manifest.webmanifest`, yang mendaftarkan skema `web+pb:` pada browser yang mendukung Protocol Handler API.

Browser tidak mengizinkan situs biasa mendaftarkan skema mentah `pb://`. Untuk aplikasi desktop yang memerlukan `pb://` langsung, siapkan installer OS khusus yang memvalidasi URI lalu meneruskannya ke halaman Protocol Manager. Jangan membuat handler yang mengeksekusi perintah dari URI atau membuka filesystem/SMB/FTP tanpa izin.

Pendaftaran PWA dilakukan oleh browser setelah situs memenuhi syarat instalasi dan HTTPS. Dukungan tiap browser/OS berbeda; pengujian pada perangkat target tetap diperlukan.
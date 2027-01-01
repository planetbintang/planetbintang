# Standards
1. Gunakan UTF-8 dan JSON untuk envelope interoperabel.
2. Versi kontrak memakai SemVer; breaking change menaikkan major.
3. Semua input eksternal divalidasi dan dibatasi ukuran.
4. Autentikasi dan otorisasi dilakukan di server.
5. CORS memakai allowlist; tidak menggunakan wildcard bersama credentials.
6. URL PB hanya alias internal dan harus dipetakan oleh router terdaftar.
7. Jangan menyatakan kompatibilitas/sertifikasi W3C tanpa proses resmi.

# Encryption and Key Management Interface

Dashboard pengelolaan kunci kriptografi dengan 10 menu: **Keys, Certificates, Encryption, Decryption, HSM, Policies, Rotation, Audit, Reports, Settings**.

## Fitur

- **Keys:** inventaris AES-256-GCM, RSA-OAEP 2048, dan ECDSA P-256; pencarian, detail, pembuatan, rotasi, dan pencabutan metadata kunci.
- **Certificates:** pencatatan metadata sertifikat, masa berlaku, dan penghapusan catatan.
- **Encryption / Decryption:** enkripsi dan dekripsi AES-256-GCM menggunakan Web Crypto API. Paket memuat versi, algoritma, ID kunci, IV, dan ciphertext dalam Base64 JSON.
- **HSM:** panel status dan pemeriksaan kesehatan simulasi; bukan koneksi perangkat keras.
- **Policies:** kebijakan ukuran kunci, interval rotasi, authenticated encryption, dan notifikasi.
- **Rotation:** membuat kunci pengganti; kunci lama ditandai Rotation Due. Migrasi ciphertext tetap harus dilakukan sebelum pencabutan.
- **Audit:** pencatatan aktivitas lokal dan ekspor CSV.
- **Reports:** ringkasan inventaris dan ekspor JSON.
- **Settings:** preferensi lokal dan backup metadata.

## Lokasi

- HTML/CSS/JavaScript: `.L/encryption-key-management.html`
- Dokumentasi: `.L/encryption-key-management.md`

Navigasi kembali menggunakan tautan relatif `./`.

## Penyimpanan dan keamanan

Metadata disimpan di localStorage. Kunci AES dibuat dengan Web Crypto API sebagai non-extractable CryptoKey dan disimpan di IndexedDB browser bila didukung. Kunci privat RSA/ECC juga dibuat non-extractable. Key material tidak diekspor. Menghapus data situs/browser dapat menghilangkan akses kunci.

Ini adalah demonstrasi front-end lokal, bukan layanan KMS produksi. Tidak ada autentikasi pengguna, otorisasi server, audit tahan manipulasi, backup kunci terkelola, koneksi HSM, atau validasi rantai X.509. Panel HSM dan indikator kepatuhan bersifat simulasi/ilustratif. Jangan memasukkan rahasia produksi atau mengandalkan demo ini untuk kepatuhan keamanan.

## Menjalankan

Buka file HTML melalui GitHub Pages atau server statis. Web Crypto API memerlukan secure context (HTTPS atau localhost) pada browser modern.
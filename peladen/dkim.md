# DKIM — PlanetBintang .L

**Antarmuka:** [./dkim.html](./dkim.html)  
**Dashboard:** [./email-security.html](./email-security.html)

## Fungsi
Membuat pasangan RSA DKIM di browser dan menampilkan TXT record public key.

## Penggunaan
1. Buka halaman HTML melalui dashboard.
2. Masukkan domain, parameter, atau file sesuai modul.
3. Jalankan tombol tindakan dan periksa hasilnya.
4. Salin record DNS atau simpan pengaturan demo bila tersedia.
5. Verifikasi dan terapkan DNS secara manual pada penyedia DNS.

## Integrasi
Navigasi menggunakan path relatif `./`. Pengaturan demo berbagi penyimpanan browser `localStorage` dengan key `pb-email-security-v1`.

## Batasan
Fitur browser tidak terhubung ke server email atau DNS. Virus Scan hanya memeriksa metadata dasar file; Phishing Protection hanya heuristik lokal; DKIM private key dibuat di browser. Untuk produksi perlu backend HTTPS dengan autentikasi, otorisasi, audit, rate limit, antivirus engine, DNS API, dan URL reputation service. Jangan commit private key atau kredensial ke repositori.

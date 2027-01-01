# Domain Text Configuration Interface

Implementasi enam menu sesuai gambar referensi:

1. **Domains** — tambah, cari, pilih, dan hapus domain; ringkasan; ekspor/impor JSON.
2. **DNS Records** — CRUD A, AAAA, CNAME, MX, TXT, NS, CAA, SRV; editor TXT; pemeriksaan konfigurasi lokal.
3. **SSL Certificates** — pencatatan sertifikat, issuer, status, expiry, dan simulasi pembaruan.
4. **Verification** — token DNS TXT per domain dan alur validasi demo.
5. **Redirects** — CRUD aturan redirect, HTTP 301/302/307/308, aktif/nonaktif.
6. **Email Routing** — CRUD alamat email, tujuan forward, prioritas, aktif/nonaktif.

## Berkas
- `domain-text-configuration.html` — aplikasi mandiri HTML, CSS, JavaScript.
- `domain-text-configuration.md` — dokumentasi modul.

## Penyimpanan dan penggunaan
Data disimpan pada `localStorage` browser dengan key `planetbintang.domainTextConfig.v1`. Ekspor dan impor JSON tersedia. Semua menu dan operasi CRUD berjalan di sisi browser tanpa dependensi eksternal.

## Integrasi produksi
Antarmuka ini merupakan frontend/demo. Mengubah data di browser **tidak** mengubah DNS publik, menerbitkan SSL sungguhan, mengubah redirect server, atau mengaktifkan mail routing. Untuk produksi, hubungkan backend terautentikasi ke API registrar/DNS provider, ACME/CA, web server, dan mail provider. Jangan menyimpan API key atau kredensial di JavaScript frontend.

DNS propagation checker saat ini hanya memeriksa konfigurasi lokal, bukan resolver publik. Verifikasi domain dan status SSL adalah simulasi sampai integrasi server tersedia.

## Menjalankan
Buka `domain-text-configuration.html` melalui browser atau host direktori `.L` dengan GitHub Pages.

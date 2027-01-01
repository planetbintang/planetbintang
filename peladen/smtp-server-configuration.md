# SMTP Server Configuration

Antarmuka konfigurasi SMTP responsif untuk repository `planetbintang/.L`, branch `io`.

## Menu
- **SMTP Settings** — hostname, port, enkripsi, autentikasi, ukuran pesan, relay, batas laju, timeout, uji validasi dan statistik.
- **Outbound** — identitas pengirim, smart host, retry, bounce address, DKIM dan TLS.
- **Inbound** — listener, koneksi, domain penerima, spam filtering dan pemindaian lampiran.
- **Relay** — kebijakan relay, jaringan tepercaya, batas penerima dan pencegahan open relay.
- **Authentication** — mekanisme SMTP AUTH, secret, SPF, DKIM, DMARC dan masa berlaku sertifikat.
- **Queues** — daftar antrean contoh, retry, remove, purge, penambahan data contoh dan ekspor CSV.

## Berkas
- `./smtp-server-configuration.html` — aplikasi lengkap (HTML, CSS, JavaScript).
- `./smtp-server-configuration.md` — dokumentasi ini.

## Menjalankan
Buka `./smtp-server-configuration.html` melalui browser atau GitHub Pages. Navigasi menu menggunakan state hash relatif (`#settings`, `#outbound`, dan seterusnya). Konfigurasi dapat disimpan ke `localStorage` browser dan diekspor sebagai JSON.

## Batasan keamanan dan integrasi
Ini adalah front-end statis. Tombol **Test Connection** hanya memeriksa format hostname serta kecocokan dasar port/enkripsi dan memberikan hasil simulasi lokal. Browser tidak membuka koneksi SMTP mentah, tidak mengirim email, dan tidak mengelola server/queue sungguhan. Data antrean adalah data contoh. Integrasi produksi memerlukan API backend SMTP yang diautentikasi, validasi sisi server, penyimpanan rahasia yang aman, kontrol akses, dan audit log. Jangan memasukkan kredensial produksi ke situs statis publik.

## Fitur
- Layout responsif desktop dan perangkat seluler.
- Form konfigurasi enam bagian sesuai menu pada referensi.
- Simpan/muat konfigurasi lokal, reset nilai inti dan ekspor JSON.
- Validasi konfigurasi koneksi secara lokal.
- Operasi antrean contoh dan ekspor CSV.
- Tidak menggunakan dependensi eksternal; tautan aset dan navigasi bersifat relatif.

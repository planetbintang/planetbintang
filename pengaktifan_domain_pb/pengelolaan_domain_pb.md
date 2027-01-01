# SISTEM PENGELOLAAN DOMAIN PLANETBINTANG

## Sasaran

Sistem pengelolaan domain PB dirancang sebagai bidang kendali terpusat untuk menginventarisasi, memeriksa, menyetujui, menerapkan, dan mengaudit pengaturan domain. Sistem ini harus mengelola domain dan layanan secara nyata melalui penyedia registrar, DNS otoritatif, server, dan API yang benar-benar terhubung. Antarmuka dokumentasi saja tidak dapat mengubah DNS atau kepemilikan domain.

## Fungsi pengelolaan yang ditetapkan

### 1. Inventaris domain
- Menambah dan memperbarui nama domain, pemilik legal, registrar, tanggal perpanjangan, status penguncian, dan penanggung jawab.
- Memisahkan status legal kepemilikan dari status teknis layanan.
- Menyimpan referensi bukti kepemilikan di penyimpanan terbatas.

### 2. Pengelolaan zona DNS
- Menampilkan SOA, NS, A, AAAA, CNAME, MX, TXT, CAA, SRV, dan PTR sesuai kebutuhan.
- Membuat, mengubah, dan menghapus catatan melalui API DNS yang terautentikasi.
- Memeriksa duplikasi, format, TTL, target, dan konflik sebelum perubahan.
- Memerlukan persetujuan untuk perubahan produksi.
- Menyimpan nilai sebelum dan sesudah perubahan serta menyediakan prosedur pemulihan.

### 3. Sertifikat dan HTTPS
- Memantau penerbit, SAN, masa berlaku, rantai kepercayaan, dan status pembaruan.
- Menjalankan ACME secara otomatis menggunakan hak akses minimum.
- Menyimpan kunci privat pada penyimpanan rahasia server, bukan pada Git atau basis data umum.
- Mengirim peringatan sebelum sertifikat kedaluwarsa.

### 4. Pengelolaan layanan dan perutean
- Memetakan nama host ke repositori, aplikasi, lingkungan, tujuan layanan, reverse proxy, dan pemeriksaan kesehatan.
- Memisahkan konfigurasi produksi, pengujian, dan pengembangan.
- Memastikan layanan asal tidak dapat diakses langsung bila rancangan mewajibkan akses melalui gerbang PB.
- Memeriksa pengalihan, aset, kuki, jalur aplikasi, dan header proxy.

### 5. Pengguna dan kewenangan
- Peran pemilik domain: menyetujui perubahan yang berdampak pada domain.
- Administrator domain: mengelola inventaris dan permintaan perubahan.
- Administrator DNS: menerapkan perubahan zona yang disetujui.
- Administrator server: mengelola gerbang jaringan, TLS, dan peladen.
- Auditor: membaca riwayat dan bukti tanpa hak mengubah.
- Terapkan MFA, akun individual, hak akses minimum, pemisahan tugas, dan pencabutan akses.

### 6. Audit dan pemantauan
- Mencatat pelaku, waktu, alamat permintaan, objek, perubahan, alasan, persetujuan, hasil, dan identitas versi konfigurasi.
- Menyimpan log secara terpusat dan melindunginya dari perubahan tidak sah.
- Memantau DNS, DNSSEC, TLS, HTTP, ketersediaan aplikasi, masa berlaku domain, dan anomali akses.
- Mengirim peringatan ke penanggung jawab yang ditetapkan.

## Alur perubahan produksi

1. Pengguna berwenang membuat permintaan perubahan.
2. Sistem memvalidasi domain, catatan, target, hak akses, dan konflik.
3. Peninjau memeriksa dampak dan rencana pemulihan.
4. Pemilik atau pemberi persetujuan menyetujui perubahan.
5. Pengendali PB menerapkan perubahan melalui API resmi.
6. Pemeriksaan pascapenerapan memvalidasi DNS, TLS, HTTP, dan kesehatan aplikasi.
7. Sistem menyimpan hasil, bukti, dan versi konfigurasi.
8. Jika pemeriksaan gagal, perubahan dibatalkan atau dipulihkan sesuai rencana.

## Antarmuka manajemen yang harus tersedia

- Ringkasan status domain dan masa berlaku.
- Daftar domain dan detail registran.
- Editor zona DNS dengan validasi.
- Panel nameserver dan DNSSEC.
- Panel sertifikat dan status ACME.
- Peta hostname, repositori, dan layanan.
- Permintaan perubahan dan persetujuan.
- Riwayat audit dan pemulihan.
- Pemeriksaan kesehatan dan notifikasi.

## Integrasi backend yang wajib

Antarmuka hanya boleh menampilkan status produksi dari API backend yang terautentikasi. Endpoint di bawah adalah kontrak kebutuhan, bukan klaim bahwa endpoint tersebut sudah tersedia:

- `GET /api/pb/domain` — daftar domain dan status.
- `GET /api/pb/domain/{nama}/dns` — daftar zona dan catatan.
- `POST /api/pb/domain/{nama}/dns/perubahan` — membuat permintaan perubahan.
- `POST /api/pb/perubahan/{id}/persetujuan` — persetujuan perubahan.
- `GET /api/pb/domain/{nama}/sertifikat` — status sertifikat.
- `GET /api/pb/domain/{nama}/pemeriksaan` — hasil pemeriksaan.
- `GET /api/pb/audit` — riwayat audit sesuai hak akses.

Setiap endpoint harus menggunakan autentikasi, otorisasi berbasis peran, perlindungan CSRF bila memakai kuki sesi, validasi masukan, pembatasan laju, pencatatan audit, dan transport HTTPS.

## Status implementasi

| Komponen | Status |
|---|---|
| Standar dan dokumentasi pengelolaan | DITAMBAHKAN |
| Desain fungsi dan alur persetujuan | DIDOKUMENTASIKAN |
| Antarmuka manajemen produksi | BELUM DIVERIFIKASI |
| Backend API manajemen | BELUM DIVERIFIKASI |
| Koneksi API registrar dan DNS | BELUM DIVERIFIKASI |
| Penerapan perubahan DNS produksi | BELUM DIVERIFIKASI |
| Audit dan pemantauan produksi | BELUM DIVERIFIKASI |

Jangan menyebut sistem manajemen sudah berfungsi sebelum antarmuka, backend, koneksi penyedia, dan tindakan perubahan berhasil diuji pada lingkungan yang sah. Tidak boleh ada tombol antarmuka yang mengaku berhasil jika backend belum mengonfirmasi hasilnya.

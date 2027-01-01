# √ PERSIAPAN KONEKSI PENYEDIA AWAN PB

## Sasaran
Menghubungkan infrastruktur komputasi ke PB Awan tanpa memindahkan kepemilikan produk dari planetbintang.
Pusat kendali tetap berada pada repositori planetbintang/pb_.
Tidak ada pembuatan sumber daya berbayar sebelum penyedia, wilayah, ukuran mesin, dan batas biaya disetujui pemilik.

## Tahap koneksi akun
1. Pemilik memilih penyedia infrastruktur yang akan dipakai.
2. Pemilik membuat akun penyedia atas kendali sendiri.
3. Buat token API dengan hak minimum yang diperlukan.
4. Simpan token di pengelola rahasia penyedia atau variabel lingkungan mesin.
5. Jangan mengirim token melalui percakapan, HTML, JavaScript browser, atau commit Git.
6. Catat hanya nama penyedia, identitas proyek, wilayah, dan status koneksi tanpa rahasia.
7. Uji identitas akun dan izin baca terlebih dahulu.
8. Tampilkan rencana biaya sebelum membuat mesin atau penyimpanan berbayar.
9. Minta persetujuan eksplisit untuk membuat sumber daya.
10. Setelah sumber daya dibuat, catat ID sumber daya dan hasil pemeriksaan kesehatan.

## Profil infrastruktur awal
- Produk: PB Awan
- Pengelola: planetbintang
- Pusat: √
- Beban awal: satu mesin aplikasi, satu basis data, satu volume cadangan.
- Sistem operasi: Linux LTS.
- Runtime: Docker Compose.
- Basis data: PostgreSQL.
- Gerbang: HTTPS melalui reverse proxy.
- Cadangan: terenkripsi dan terpisah dari mesin utama.

## Persetujuan biaya
Sebelum provisioning, tampilkan:
- biaya mesin per bulan;
- biaya volume dan cadangan;
- biaya lalu lintas keluar;
- biaya alamat IP atau layanan tambahan;
- pajak dan kurs yang berlaku;
- batas pengeluaran dan cara mematikan sumber daya.

Jangan memilih paket berbayar secara otomatis. Jangan membuat mesin hanya karena token API tersedia.

## Data yang diperlukan dari pemilik
- Nama penyedia cloud.
- Wilayah pusat data.
- Batas biaya bulanan dalam rupiah.
- Persetujuan ukuran mesin dan biaya yang ditampilkan.
- Domain yang akan dipakai, bila sudah dimiliki.

## Setelah akun tersambung
Urutan teknis:
1. Verifikasi akun dan izin API secara baca saja.
2. Periksa kuota, wilayah, harga, dan ketersediaan.
3. Susun rencana provisioning.
4. Minta persetujuan biaya final.
5. Buat jaringan dan mesin Linux.
6. Pasang Docker dan jalankan paket pb_peladen_mandiri.
7. Pasang TLS dan domain.
8. Uji /api/pb/status dari internet.
9. Aktifkan pencadangan dan pemantauan.

## Status saat dokumen dibuat
Belum ada akun penyedia yang terhubung.
Belum ada token API yang dipasang.
Belum ada sumber daya cloud yang dibuat.
Belum ada biaya cloud yang dimulai.

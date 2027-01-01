# Peta 50 Fitur Lanjutan PB Panel Kontrol

Dokumen ini menjadi spesifikasi kerja bertahap untuk panel hosting. Status yang disebut **fondasi tersedia** berarti skema atau konfigurasi pendukung sudah ditulis; bukan bukti layanan aktif di server produksi. Fitur baru dinyatakan aktif setelah adaptor, izin sistem, dan pemeriksaan operasional dipasang serta diverifikasi.

## A. Akses FTP dan SFTP pelanggan
1. Akun FTPS virtual per pelanggan dengan identitas terpisah.
2. Kata sandi akun transfer disimpan sebagai hash bcrypt dan tidak dapat dibaca kembali.
3. Akar direktori terkurung agar pengguna tidak dapat keluar dari ruang akunnya.
4. Kewajiban TLS untuk seluruh sesi FTP eksplisit.
5. Pembatasan jumlah sesi serentak per alamat IP.
6. Batas percobaan masuk dan penundaan autentikasi.
7. Kuota penyimpanan per akun transfer.
8. Daftar izin alamat IPv4 dan IPv6 berbasis CIDR.
9. Catatan sesi masuk, keluar, dan pemutusan koneksi.
10. Audit unggah, unduh, hapus, ubah nama, dan pembuatan direktori.
11. Kunci publik SSH opsional untuk provisioning SFTP tanpa kata sandi — fondasi kode tersedia.
12. Penonaktifan shell interaktif dan pembatasan perintah SFTP — konfigurasi OpenSSH tersedia.
13. Direktori chroot dengan akar milik root dan direktori data milik pengguna — helper provisioning tersedia.
14. Rotasi kunci SSH dan pencabutan kunci lama — belum tersedia pada panel.
15. Batas laju transfer dan jumlah koneksi per akun — perlu penegakan daemon/sistem.

## B. Manajemen situs dan domain
16. Alias domain dan domain tambahan dengan pemeriksaan kepemilikan.
17. Pengalihan HTTP ke HTTPS dengan kebijakan per domain.
18. Pengelolaan akar dokumen dan pemetaan subdomain.
19. Pengaturan versi PHP per domain.
20. Pengaturan ekstensi PHP yang diizinkan per paket.
21. Pengaturan batas unggah, waktu eksekusi, dan memori PHP.
22. Pengelolaan berkas konfigurasi situs dengan validasi sebelum penerapan.
23. Penguncian direktori sensitif dan berkas rahasia.
24. Pemeriksaan masa berlaku sertifikat TLS dan pengingat perpanjangan.
25. Penerbitan dan pembaruan sertifikat melalui adaptor ACME.

## C. Cadangan dan pemulihan
26. Kebijakan cadangan terjadwal harian, mingguan, dan bulanan.
27. Cadangan terpisah untuk berkas situs, basis data, dan surel.
28. Enkripsi cadangan sebelum dikirim ke penyimpanan.
29. Retensi cadangan berdasarkan jumlah versi dan usia.
30. Pemulihan selektif per berkas, direktori, atau basis data.
31. Verifikasi checksum setelah pencadangan dan pemulihan.
32. Tujuan penyimpanan lokal dan penyimpanan objek eksternal.
33. Catatan riwayat, ukuran, durasi, dan hasil pekerjaan cadangan.

## D. Keamanan dan identitas
34. Autentikasi multifaktor untuk pemilik dan administrator.
35. Pengelolaan sesi aktif dan pencabutan sesi dari panel.
36. Pembatasan masuk berdasarkan IP dan kebijakan lokasi.
37. Kunci API dengan izin granular, masa berlaku, dan pencabutan.
38. Catatan audit yang tidak dapat diubah melalui antarmuka pelanggan.
39. Kebijakan kata sandi, pemulihan akun, dan verifikasi alamat surel.
40. Pemindaian berkas berbahaya melalui mesin pemindai yang dikonfigurasi.

## E. Operasi peladen dan observabilitas
41. Grafik CPU, memori, disk, dan lalu lintas per akun.
42. Peringatan ambang batas kuota dan kapasitas peladen.
43. Pemantauan status daemon web, DNS, surel, basis data, dan transfer.
44. Inventaris peladen, zona waktu, versi perangkat lunak, dan kapasitas.
45. Penjadwalan pekerjaan pemeliharaan dengan kunci idempotensi.
46. Kebijakan percobaan ulang antrean dengan jeda bertingkat.
47. Tampilan kegagalan provisioning beserta kode dan langkah pemulihan.
48. Pembatasan sumber daya akun menggunakan mekanisme sistem operasi.
49. Pengelolaan firewall melalui adaptor dengan daftar aturan yang diizinkan.
50. Laporan kapasitas, penggunaan, insiden, dan perubahan konfigurasi.

## Tahap implementasi yang sedang dikerjakan

Tahap berikutnya mengerjakan jalur transfer pelanggan. Fondasi FTPS yang ditambahkan pada tahap ini meliputi skema akses dan audit, konfigurasi ProFTPD berbasis SQL, pembatasan TLS, serta panduan akun baca-saja. SFTP memerlukan integrasi OpenSSH dan helper sistem yang berjalan dengan hak minimum; jangan mengaktifkannya hanya dengan menyalin konfigurasi.

## Batas keamanan dan penerapan

- Jalankan daemon transfer pada peladen terpisah atau ruang layanan yang dibatasi.
- Jangan menyimpan kata sandi asli pada antrean, log, atau catatan audit.
- Jangan memberikan hak administrator basis data kepada daemon transfer.
- Akar direktori pelanggan harus diverifikasi dan tidak boleh melewati direktori penyimpanan yang ditetapkan.
- Gunakan FTPS atau SFTP; jangan mengaktifkan FTP polos pada jaringan publik.
- Kuota, pembatasan laju, dan daftar izin IP harus ditegakkan oleh daemon atau sistem operasi, bukan hanya ditampilkan di panel.
- Konfigurasi pada repositori adalah artefak penerapan. Layanan belum dianggap aktif sebelum paket daemon, sertifikat, izin direktori, firewall, dan koneksi basis data dikonfigurasi di server.


## Kemajuan implementasi SFTP

Fondasi untuk fitur 11–13 sudah ditambahkan pada kode panel, migrasi basis data, helper administratif, dan konfigurasi OpenSSH. Fitur 14–15 masih menjadi pekerjaan lanjutan dan tidak boleh dianggap aktif.

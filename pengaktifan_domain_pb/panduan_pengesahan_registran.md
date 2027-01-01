# Pemeriksaan pengesahan registran PB

Pemeriksa ini menjalankan validasi format domain dengan REGEX, pemeriksaan RDAP, DNS melalui DNS-over-HTTPS, TLS, HTTPS, serta integritas byte dan SHA-256 terhadap berkas kendali utama.

## Pelaksanaan

Jalankan dari akar repositori pada cabang io:

```sh
node pengaktifan_domain_pb/pemeriksa_pengesahan_registran.mjs
```

Alur GitHub Actions menjalankan pemeriksaan setiap enam jam, saat perubahan pada direktori pengaktifan domain, dan saat diminta secara manual. Laporan disimpan sebagai artefak tindakan GitHub.

## Batas kewenangan

Pemeriksaan teknis tidak mengesahkan identitas registran atau hak milik hukum. RDAP dapat menunjukkan catatan registrar dan registran yang dipublikasikan, tetapi data dapat disamarkan. Pengesahan akhir tetap memerlukan bukti resmi registrar, dokumen legal yang cocok, uji akses akun registrar oleh pemegang yang sah, dan persetujuan pemilik.

Pemeriksa tidak mengubah delegasi DNS, nameserver, DNSSEC, akun registrar, peladen, atau sertifikat produksi. Tidak ada status AKTIF yang diterbitkan hanya berdasarkan keberhasilan pemindaian teknis.

## Kriteria hasil

- REGEX: format domain harus cocok.
- BINER: berkas harus tersedia, tidak kosong, dan dapat dibaca ulang sebagai UTF-8 tanpa perubahan byte.
- SHA-256: sidik hash dicatat untuk pemeriksaan integritas setiap berkas.
- RDAP: catatan registrasi publik diperiksa bila layanan tersedia.
- DNS: NS, A, AAAA, DS, dan A untuk www diperiksa.
- TLS/HTTPS: rantai sertifikat, kecocokan nama host, respons HTTPS, dan versi TLS diperiksa.

Laporan tidak menyimpan nama, surel, alamat, atau rincian kontak registran dari RDAP. Hasil hanya mencatat indikator keberadaan dan status teknis.

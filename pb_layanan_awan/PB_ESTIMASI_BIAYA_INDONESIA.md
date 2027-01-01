# √ EVALUASI BIAYA PB AWAN WILAYAH INDONESIA

Tanggal pemeriksaan: 31 Desember 2026.
Keputusan pemilik: belum memilih penyedia.
Batas evaluasi: Rp50.000.000 per bulan.
Persetujuan pembelian: TIDAK DIBERIKAN.
Provisioning: DILARANG sampai penawaran final disetujui eksplisit.

## Harga publik yang ditemukan

| Penyedia | Paket pembanding | Harga tampil | Catatan |
|---|---|---:|---|
| Qwords | SC4, 2 vCPU, 4 GB RAM, 80 GB SSD, 4 TB | Rp435.000/bulan | Lokasi Jakarta; harga promosi |
| Qwords | SC8, 4 vCPU, 8 GB RAM, 160 GB SSD, 8 TB | Rp635.000/bulan | Lokasi Jakarta; harga promosi |
| Nusa Cloud | NCC 60, 2 vCPU, 4 GB RAM, 60 GB SSD | Rp295.000/bulan | Jakarta/Medan; bandwidth unmetered menurut halaman; pajak perlu dikonfirmasi |
| Nusa Cloud | NCC 100, 4 vCPU, 8 GB RAM, 100 GB SSD | Rp695.000/bulan | Jakarta/Medan; bandwidth unmetered menurut halaman |
| DewaBiz | Hemat 2 vCPU, 4 GB RAM, 60 GB SSD | Rp190.000/bulan | Jakarta; prabayar, tidak bisa ganti paket; belum termasuk PPN |
| DewaBiz | Standar 2 vCPU, 4 GB RAM, 80 GB SSD | Rp380.000/bulan | Jakarta; belum termasuk PPN |
| NusaCyber | VPS Jakarta 4 GB | Rp729.000/bulan | 2 vCPU, 4 GB RAM, 80 GB SSD |
| Jetorbit | Cloud Classic 1 | Rp119.000/bulan | 2 vCPU, 4 GB RAM, 80 GB SSD; harga bulanan ditagih tahunan, belum termasuk PPN 11% |

Sumber harga:
- Qwords: https://www.qwords.com/vps-indonesia/cloud-vps-kvm-ssd/
- Nusa Cloud: https://www.nusa.id/cloud
- DewaBiz: https://dewabiz.com/vps-dewacloud
- NusaCyber: https://nusacyber.com/products/cloud-vps
- Jetorbit: https://www.jetorbit.com/cloud-vps/classic

Harga adalah nilai yang ditampilkan pada halaman publik saat pemeriksaan, bukan penawaran yang dijamin. Promo, ketersediaan, pajak, syarat pembayaran, SLA, dan biaya tambahan dapat berubah.

## Rencana biaya PB Awan untuk evaluasi saja

| Komponen | Anggaran perencanaan/bulan |
|---|---:|
| Mesin aplikasi utama | Rp200.000–Rp700.000 |
| Mesin cadangan/staging opsional | Rp200.000–Rp700.000 |
| Penyimpanan persisten dan snapshot | Rp100.000–Rp750.000 |
| Cadangan terpisah | Rp100.000–Rp500.000 |
| Domain, DNS, TLS | Rp0–Rp200.000 |
| Pemantauan dan ruang biaya lain | Rp100.000–Rp500.000 |
| **Kisaran total perencanaan** | **Rp700.000–Rp3.350.000/bulan** |

Kisaran di atas bukan penawaran final. PostgreSQL pada mesin yang sama dapat mengurangi biaya awal, tetapi meningkatkan risiko satu titik kegagalan. Layanan basis data terkelola, redundansi lintas zona, dukungan terkelola, dan lalu lintas tinggi dapat menambah biaya. Minta harga tertulis untuk semua komponen.

## Plafon pemilik

Rp50.000.000 per bulan adalah batas maksimum untuk mengevaluasi pilihan, bukan target belanja, bukan deposit, dan bukan persetujuan pembelian. Tidak ada pengeluaran yang diizinkan berdasarkan keputusan saat ini.

## Hal yang wajib dibandingkan sebelum rekomendasi

1. Lokasi fisik pusat data Indonesia dan pilihan kota.
2. CPU, RAM, SSD/NVMe, IOPS, dan kemampuan peningkatan kapasitas.
3. IP publik, kuota bandwidth, biaya transfer keluar, dan perlindungan DDoS.
4. SLA uptime, dukungan, waktu pemulihan, dan kebijakan pemeliharaan.
5. Snapshot, backup eksternal, retensi, dan biaya pemulihan.
6. Pajak, siklus tagihan, komitmen tahunan, biaya setup, dan biaya pembatalan.
7. Akses root, firewall, jaringan privat, dan ekspor data saat pindah penyedia.

## Gerbang persetujuan

- Status penyedia: belum dipilih.
- Status akun penyedia: belum terhubung.
- Status token API: belum dipasang.
- Status penawaran final: belum ada.
- Persetujuan pembelian: belum diberikan.
- Persetujuan provisioning: belum diberikan.
- Sumber daya berbayar: tidak boleh dibuat.

Tahap berikutnya hanya menyusun perbandingan tertulis dan meminta penawaran resmi. Jangan membuat mesin, volume, IP berbayar, basis data berbayar, atau layanan tambahan sampai pemilik menyetujui penyedia, paket, rincian biaya total, serta jumlah tagihan final secara eksplisit.

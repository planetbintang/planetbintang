# HOST MANAGEMENT CENTER — Host Management Center

Pusat kendali inventaris host, kapasitas, layanan, jaringan, dan aktivitas.

## Menu terintegrasi

- [HOST MANAGEMENT CENTER](./hostmanagementcenter.html)
- [HOSTS](./hosts.html)
- [SERVICES](./services.html)
- [PORTS](./ports.html)
- [PROTOCOLS](./protocols.html)
- [FIREWALL](./firewall.html)
- [LOAD BALANCER](./loadbalancer.html)
- [CLUSTERS](./clusters.html)
- [MONITORING](./monitoring.html)
- [LOGS](./logs.html)
- [ALERTS](./alerts.html)
- [REPORTS](./reports.html)
- [SETTINGS](./settings.html)

## Fungsi
- Ringkasan host, layanan, alert, dan metrik resource.
- Pencarian dan filter tabel.
- Tambah data, ubah status, hapus data contoh.
- Ekspor tabel ke CSV.
- Penyimpanan lokal browser dengan localStorage.
- Navigasi antarhalaman memakai jalur relatif `./`.

## Batasan produksi
CRUD pada halaman statis ini hanya mengubah data lokal browser, bukan server sungguhan. Operasi produksi memerlukan backend/API terautentikasi, validasi izin di server, audit log, dan HTTPS. Jangan menyimpan password, token, atau private key di JavaScript sisi klien.

## Berkas
- `hostmanagementcenter.html` — HTML, CSS, JavaScript.
- `hostmanagementcenter.md` — dokumentasi menu.

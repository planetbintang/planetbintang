# Variables — Workflow Automation

Kelola variabel global yang dapat digunakan sebagai konfigurasi workflow.

## Fitur
- Tambah dan hapus pasangan nama/nilai.
- Penyimpanan browser melalui localStorage dengan key `planetbintang.workflowVariables.v1`.
- Navigasi relatif ke 12 menu Workflow Automation melalui `./`.

## Catatan produksi
Penyimpanan saat ini lokal pada browser. Untuk variabel bersama antar pengguna/perangkat, gunakan backend dengan kontrol akses, validasi, dan audit log. Jangan simpan secret atau API key di localStorage.
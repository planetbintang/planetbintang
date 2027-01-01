# Active Flows — Workflow Automation

Daftar workflow aktif, jeda, lanjutkan, dan arsipkan.

## File
- `active-flows.html` — halaman mandiri berisi HTML, CSS, dan JavaScript.
- Navigasi antarmenu menggunakan path relatif `./`.

## Fitur
- Editor workflow visual dan formulir konfigurasi.
- Trigger: Form Submit, API Call, Schedule, Webhook.
- Condition: field, operator, dan value.
- Action: Send Email, Create Task, Update Record, Call API.
- Delay timer: seconds, minutes, hours, days.
- Save Draft, Publish, Test Workflow, Add Step, edit, pause/activate, dan delete.
- Penyimpanan data demo menggunakan `localStorage` pada browser.
- Riwayat simulasi disimpan secara lokal.

## Integrasi
Seluruh menu berada di direktori `.L` dan saling terhubung dengan tautan relatif `./active-flows.html`. Kunci penyimpanan bersama: `planetbintang.workflowAutomation.v1`.

## Catatan produksi
Fungsi simpan, edit, hapus, status, dan simulasi berjalan di browser. Pengiriman email, pembuatan task pada layanan eksternal, update database, dan pemanggilan API nyata memerlukan backend, endpoint, autentikasi, serta validasi server. Jangan menaruh secret/API key di HTML sisi klien.

## Penggunaan
Buka `active-flows.html` melalui server web atau GitHub Pages. Isi nama workflow, atur trigger/kondisi/action, lalu simpan sebagai draft atau publish.

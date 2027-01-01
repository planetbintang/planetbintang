# Actions — PlanetBintang .L

Tindakan workflow seperti mengirim email, menunggu, memberi label, dan memanggil webhook.

## Lokasi
- File antarmuka: `./actions.html`
- Navigasi antar-menu menggunakan path relatif `./`.
- Branch target: `io`

## Menu terintegrasi
- [Workflows](./workflows.html)
- [Triggers](./triggers.html)
- [Actions](./actions.html)
- [Conditions](./conditions.html)
- [Schedules](./schedules.html)
- [Analytics](./analytics.html)

## Fungsi
- Mengelola tindakan Send Email, Wait, Add/Remove Tag, Update Contact, dan Webhook.
- Konfigurasi dapat dipakai sebagai katalog workflow.

## Penyimpanan dan keamanan
Data demo/config disimpan pada `localStorage` browser dengan namespace `pb.emailAutomation.v1`. Pengiriman email, scheduler, webhook, dan pemrosesan kontak nyata memerlukan backend serta kredensial rahasia di server. Jangan menyimpan API key atau password di halaman publik.

## Status integrasi
Semua enam halaman saling terhubung dengan tautan relatif `./`. Aksi simulasi dan pengelolaan konfigurasi bekerja lokal pada browser.

# Workflows — PlanetBintang .L

Pusat penyusunan, pengaktifan, pengujian, dan pemantauan alur otomatis.

## Lokasi
- File antarmuka: `./workflows.html`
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
- Membuat, mengedit, mengaktifkan, menjeda, menghapus, dan menguji workflow.
- Ringkasan workflow aktif dan persentase keberhasilan simulasi.
- Impor/ekspor konfigurasi JSON.

## Penyimpanan dan keamanan
Data demo/config disimpan pada `localStorage` browser dengan namespace `pb.emailAutomation.v1`. Pengiriman email, scheduler, webhook, dan pemrosesan kontak nyata memerlukan backend serta kredensial rahasia di server. Jangan menyimpan API key atau password di halaman publik.

## Status integrasi
Semua enam halaman saling terhubung dengan tautan relatif `./`. Aksi simulasi dan pengelolaan konfigurasi bekerja lokal pada browser.

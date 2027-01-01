# Priority — Notification Preferences

## Tujuan
Mengatur tingkatan Critical, High, Medium, dan Low serta kanal pengiriman berdasarkan prioritas.

## Navigasi terintegrasi
- [Email](./Email.html)
- [Push](./Push.html)
- [SMS](./SMS.html)
- [In-App](./In-App.html)
- [Webhooks](./Webhooks.html)
- [Templates](./Templates.html)
- [Schedules](./Schedules.html)
- [Quiet-Hours](./Quiet-Hours.html)
- [Channels](./Channels.html)
- [Groups](./Groups.html)
- [Priority](./Priority.html)
- [Digest](./Digest.html)

## Fitur
- Halaman terintegrasi dengan navigasi relatif `./`.
- Preferensi disimpan secara lokal menggunakan localStorage.
- Save Preferences menyimpan konfigurasi browser.
- Reset to Default menghapus konfigurasi lokal setelah konfirmasi.
- Send Test Notification memvalidasi kesiapan kanal pada antarmuka.

## Integrasi produksi
Pengiriman nyata memerlukan backend/API serta kredensial provider. Jangan menyimpan token atau secret privat di HTML/JavaScript sisi klien.

## File
- `Priority.html` — HTML, CSS, dan JavaScript.
- `Priority.md` — dokumentasi modul.

# Notification Preferences

Workspace pengaturan notifikasi terpadu dengan navigasi 12 bagian: Email, Push, SMS, In-App, Webhooks, Templates, Schedules, Quiet Hours, Channels, Groups, Priority, dan Digest.

## File
- `Notification-Preferences.html` — antarmuka responsif, CSS, JavaScript, validasi, navigasi tab, penyimpanan lokal, impor/ekspor JSON, dan simulasi uji notifikasi.
- `Notification-Preferences.md` — dokumentasi modul.

## Fitur
- Mengaktifkan/nonaktifkan kanal Email, Push, SMS, In-App, dan integrasi Slack.
- Matriks preferensi event: New User Registration, Password Change, System Alert, Weekly Report, Payment Received, dan Task Assignment.
- Pengaturan quiet hours, zona waktu, jadwal digest, dan prioritas.
- Panel khusus Push, SMS, In-App, Webhooks, Templates, Schedules, Quiet Hours, Channels, Groups, Priority, dan Digest.
- Simpan preferensi pada browser menggunakan localStorage dengan key `planetbintang.notificationPreferences`.
- Ekspor dan impor konfigurasi JSON.
- Reset ke nilai awal dan simulasi Send Test Notification.
- Navigasi antar bagian dalam halaman; semua tautan dan aset lokal menggunakan path relatif.

## Navigasi modul yang tersedia
- [Email](./Email.html)
- [Push](./Push.html)
- [SMS](./SMS.html)
- [In-App](./In-App.html)
- [Webhooks](./Webhooks.html)
- [Templates](./Templates.html)
- [Schedules](./Schedules.html)
- [Quiet Hours](./Quiet-Hours.html)
- [Channels](./Channels.html)
- [Groups](./Groups.html)
- [Priority](./Priority.html)
- [Digest](./Digest.html)

## Catatan integrasi produksi
Halaman ini menyediakan konfigurasi UI dan penyimpanan browser. Pengiriman email/SMS/push/webhook sungguhan, penjadwalan server, serta pengelolaan penerima membutuhkan backend/API terautentikasi. Tombol uji saat ini hanya simulasi UI. Jangan menaruh API key, token, atau signing secret di HTML/JavaScript sisi klien.

## Publikasi
Repositori: `planetbintang/.L`  
Branch: `io`  
GitHub Pages: https://planetbintang.github.io/.L/Notification-Preferences.html

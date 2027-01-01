# Quiet Hours — Notification Preferences

## Tujuan
Jam tenang, rentang waktu, zona waktu, dan pengecualian alert kritis.

## Navigasi terintegrasi
Halaman ini merupakan bagian dari workspace Notification Preferences pada repositori `planetbintang/.L`, branch `io`.

- [Email](./Email.html) — Mengaktifkan kanal email dan mengatur matriks event untuk email, push, SMS, dan in-app.
- [Push](./Push.html) — Pengaturan push, cakupan perangkat, perilaku pengiriman, dan suara.
- [SMS](./SMS.html) — Pengaturan SMS, nomor tujuan, provider, serta batas pengiriman.
- [In-App](./In-App.html) — Inbox notifikasi dalam aplikasi, retensi, badge, dan penandaan telah dibaca.
- [Webhooks](./Webhooks.html) — Daftar endpoint webhook, metode HTTP, signing, dan retry.
- [Templates](./Templates.html) — Editor template notifikasi berdasarkan event, kanal, dan bahasa.
- [Schedules](./Schedules.html) — Jadwal pengiriman terjadwal, frekuensi, waktu, dan zona waktu.
- [Quiet Hours](./Quiet-Hours.html) — Jam tenang, rentang waktu, zona waktu, dan pengecualian alert kritis.
- [Channels](./Channels.html) — Aturan kanal utama, kanal fallback, dan perilaku saat gagal.
- [Groups](./Groups.html) — Pengelompokan penerima notifikasi.
- [Priority](./Priority.html) — Tingkat prioritas Critical, High, Medium, dan Low serta aturan delivery.
- [Digest](./Digest.html) — Ringkasan notifikasi berkala, frekuensi, waktu, zona waktu, dan event prioritas rendah.

## Fitur
- Antarmuka responsif untuk desktop dan perangkat mobile.
- Pengaturan disimpan pada browser melalui `localStorage` dengan key `planetbintang.notificationPreferences`.
- Tombol **Save Preferences** menyimpan konfigurasi lokal.
- Tombol **Reset to Default** menghapus konfigurasi lokal setelah konfirmasi.
- Tombol **Send Test Notification** memvalidasi kesiapan kanal dan menampilkan hasil uji antarmuka.
- Navigasi antarhalaman menggunakan path relatif `./`.

## Penggunaan
1. Buka `Quiet-Hours.html`.
2. Ubah pengaturan pada bagian Quiet Hours.
3. Simpan melalui **Save Preferences**.
4. Gunakan navigasi tab untuk membuka bagian lain.

## Integrasi produksi
Implementasi browser ini menyediakan UI dan penyimpanan lokal. Pengiriman email, SMS, push, webhook, dan digest produksi memerlukan backend/API serta kredensial provider. Jangan menyimpan secret atau token privat di HTML/JavaScript sisi klien. Hubungkan tombol simpan dan uji ke endpoint server sesuai autentikasi aplikasi.

## File
- `Quiet-Hours.html` — HTML, CSS, JavaScript.
- `Quiet-Hours.md` — dokumentasi modul.

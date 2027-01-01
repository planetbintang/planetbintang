# √ IDENTITAS PUSAT

Komponen identitas pusat untuk lingkungan desktop √OS AI TER.

## Identitas sistem
- Nama: **Nurdin Jaelani**
- Peran: **Pencipta**, **Pemilik**, **Pendiri**, dan **Pengelola Utama**
- Sistem: **√OS AI TER**

## Integrasi
Modul `identitas-pusat.js` menyediakan:
- `mount()` untuk menampilkan kartu identitas pada elemen `#sqrt-center-identity` dan `#sqrt-about-identity`.
- `getIdentity()` untuk membaca konfigurasi identitas.
- `window.SqrtCenterIdentity` sebagai API browser.

Komponen menggunakan DOM API dan CSS internal, tanpa dependensi eksternal. Ubah konfigurasi `IDENTITY` pada modul jika deklarasi identitas sistem perlu diperbarui.

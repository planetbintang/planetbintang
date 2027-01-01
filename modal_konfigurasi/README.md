# Pusat Konfigurasi Modal Konten PlanetBintang

## Isi
- `index.html`: antarmuka katalog, pencarian, penyaringan, dan pratinjau.
- `mesin-modal.js`: mesin modal, 14.000 rekaman konfigurasi, validasi, penyimpanan peristiwa, pengelolaan fokus, dan pemicu deklaratif.

## Katalog 14.000 konfigurasi
Katalog dibentuk secara deterministik dari 140 bidang x 100 konfigurasi. Identitas tiap konfigurasi unik. Ini adalah 14.000 rekaman konfigurasi yang dihasilkan oleh mesin, bukan 14.000 berkas fisik terpisah. Pendekatan ini menghindari pembengkakan repositori dan duplikasi kode.

## Fungsi publik
Gunakan `window.PlanetBintangModal`:
- `buka(id, isi, opsi)`
- `tutup()`
- `simpan()`
- `cari(teks, batas)`
- `pilih(id)`
- `daftar()`
- `statistik()`
- `validasi(objek)`
- `buatKartu(data)`
- `pasangPemicu(akar)`

## Pemicu modal
Tambahkan atribut `data-pb-modal="modal-001-001"` pada tombol. Opsional, gunakan `data-pb-isi="Isi modal"`.

## Integrasi
Muat `mesin-modal.js` pada halaman yang membutuhkan modal. Modul ini memakai JavaScript bawaan peramban tanpa pustaka eksternal dan tidak mengubah kode halaman lain secara otomatis.

## Tema
Putih-biru, kaca buram, responsif, tombol persegi lembut, dan dukungan papan ketik Escape serta Tab.

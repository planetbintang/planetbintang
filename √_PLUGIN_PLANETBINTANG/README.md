# ALL PLUGIN PLANETBINTANG

Pusat registrasi dan panel kendali 50 plugin internal PlanetBintang.

## Koneksi antarsistem

- `daftar_plugin.json` menjadi daftar utama untuk 50 plugin.
- `registri_peladen.js` memuat 50 pengaturan operasi dari setiap plugin.
- `Sistem_Server/indeks.js` menggabungkan daftar utama, pengaturan plugin, keamanan, basis data, dan penyedia.
- `buatPenanganServerPlanetBintang` memasang gerbang plugin di depan penangan server yang sudah ada tanpa mengganti rute lama.
- `pemasang_plugin.js` menyatukan autentikasi, otorisasi, CSRF, basis data, audit, pemeriksaan kesehatan, dan adaptor penyedia.
- `penghubung_plugin.js` menjadi satu penangan HTTP untuk seluruh rute plugin.
- `klien_gerbang.js` menjadi jalur komunikasi bersama modul plugin.
- `panel_plugin.html` dan `panel_plugin.js` menampilkan status yang dibaca dari pemeriksaan backend.

## Pemasangan pada peladen

Gunakan ekspor `buatPenanganServerPlanetBintang` dari `Sistem_Server/indeks.js` untuk menggabungkan rute plugin dengan penangan server yang sudah ada.

```js
import { buatPenanganServerPlanetBintang } from "./Sistem_Server/indeks.js";

const tanganiPermintaan = buatPenanganServerPlanetBintang({
  keamanan: layananKeamanan,
  basisData: layananBasisData,
  penyedia: adaptorPenyedia,
  penanganLain: penanganServerLama
});
```

- `keamanan`: fungsi autentikasi sesi, otorisasi per operasi, dan verifikasi token CSRF.
- `basisData`: fungsi pengambilan pengaturan plugin, pencatatan audit, dan pemeriksaan kesehatan basis data.
- `penyedia`: fungsi operasi nyata dengan kunci `id_plugin:nama_operasi` atau objek per plugin.
- `penanganLain`: fungsi penangan server lama yang menerima rute selain awalan plugin.

Penangan mengembalikan fungsi Fetch API. Pasang fungsi tersebut pada peladen aplikasi. Jangan membuat fungsi penyedia kosong atau jawaban tiruan. Operasi tanpa penyedia nyata akan mengembalikan HTTP 503.

## Rute API

- `GET /api/planetbintang/plugin/status`: status agregat 50 plugin, dilindungi autentikasi dan izin pusat kendali.
- `GET /api/planetbintang/plugin/{id_plugin}/status`: status satu plugin.
- `/api/planetbintang/plugin/{id_plugin}/{nama_operasi}`: menjalankan operasi sesuai metode yang ditetapkan dalam pengaturan plugin.

## Pengamanan

- Autentikasi dan otorisasi diterapkan pada setiap operasi.
- Operasi perubahan memerlukan verifikasi CSRF melalui tajuk `X-CSRF-Token`.
- Muatan JSON dibatasi 64 KiB.
- Asal permintaan lintas situs ditolak.
- Catatan audit tidak boleh memuat token atau rahasia.
- Rahasia penyedia hanya disimpan di lingkungan peladen.
- Perubahan DNS, domain, firewall, IP, server, VPN, terowongan, dan penyimpanan awan memerlukan persetujuan yang sesuai.

## Status penerapan

Registri, pengaturan plugin, penangan server, dan panel terhubung melalui satu titik pemasangan. Status operasi tetap belum siap sampai autentikasi, basis data, audit, token CSRF, dan fungsi penyedia nyata diberikan oleh lingkungan peladen. GitHub Pages hanya menyajikan antarmuka statis dan tidak menjalankan backend.

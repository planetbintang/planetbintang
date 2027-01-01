# Pemasangan gerbang plugin pada peladen utama

## Sambungan sistem

Registri 50 plugin dimuat oleh `√_PLUGIN_PLANETBINTANG/registri_peladen.js`. Pabrik gerbang berada pada `Sistem_Server/Pengelola_Permintaan/pemasang_plugin.js` dan diekspor melalui `Sistem_Server/indeks.js`.

Gunakan `buatPenanganPermintaanUtama` untuk menempatkan rute plugin di depan pengendali HTTP yang telah digunakan. Pengendali lama tetap menjadi penangan semua rute selain `/api/planetbintang/plugin`.

```js
import {
  buatGerbangPluginPlanetBintang,
  buatPenanganPermintaanUtama
} from "./Sistem_Server/indeks.js";

const gerbangPlugin = buatGerbangPluginPlanetBintang({
  keamanan: layananKeamanan,
  basisData: layananBasisData,
  penyedia: penghubungPenyedia
});

const tanganiPermintaan = buatPenanganPermintaanUtama({
  penghubungPlugin: gerbangPlugin,
  penanganLain: penanganHttpYangSudahAda
});
```

Runtime peladen harus meneruskan permintaan masuk ke `tanganiPermintaan`. Pabrik gerbang menolak konfigurasi jika autentikasi, otorisasi, verifikasi CSRF, audit, atau pemeriksaan basis data tidak tersedia.

## Penghubung penyedia

Peta penyedia memakai kunci `id_plugin:nama_operasi` atau objek bertingkat berdasarkan ID plugin. Setiap operasi harus memanggil layanan nyata melalui kredensial yang disimpan di sisi peladen. Penghubung yang belum tersedia menghasilkan HTTP 503; jangan mengembalikan keberhasilan palsu.

## Status koneksi

- Antarmuka utama membuka panel plugin dari menu aplikasi internal.
- Panel membaca registri 50 plugin dan memeriksa status melalui gerbang API.
- Gerbang menjalankan autentikasi, otorisasi, perlindungan CSRF, validasi metode dan masukan, serta audit.
- Basis data dan penyedia eksternal dipasangkan melalui dependensi runtime.
- Operasi DNS, domain, alamat IP, firewall, VPN, terowongan, dan server tidak boleh dijalankan tanpa izin yang sesuai.

## Batas pelaksanaan

Kode integrasi tidak dengan sendirinya mengaktifkan server. Runtime produksi harus memasang penangan permintaan, layanan keamanan, basis data, dan penghubung penyedia. GitHub Pages hanya menyajikan berkas statis dan tidak menjalankan rute API server.

# Integrasi gerbang plugin ke peladen utama PlanetBintang

## Titik integrasi

Gunakan `buatPenanganPermintaanPlanetBintang` dari `Sistem_Server/penghubung_permintaan.js`. Fungsi ini memasang gerbang plugin pada awalan `/api/planetbintang/plugin` dan meneruskan jalur lain ke penangan lama. Penangan lama wajib diberikan agar rute yang sudah ada tidak tertimpa.

## Pemasangan pada peladen yang sudah berjalan

```js
import { buatPenanganPermintaanPlanetBintang } from "./Sistem_Server/penghubung_permintaan.js";
import { penanganPermintaanLama } from "./peladen_utama.js";
import { layananKeamanan, layananBasisData, penghubungPenyedia } from "./layanan_peladen.js";

export const tanganiPermintaan = buatPenanganPermintaanPlanetBintang({
  penanganLama: penanganPermintaanLama,
  keamanan: {
    autentikasi: (request) => layananKeamanan.verifikasiSesi(request),
    otorisasi: (sesi, konteks) => layananKeamanan.periksaIzin(sesi, konteks),
    verifikasiCsrf: (request, sesi) => layananKeamanan.verifikasiCsrf(request, sesi)
  },
  basisData: {
    ambilPengaturanPlugin: (id) => layananBasisData.ambilPengaturanPlugin(id),
    catatAuditPlugin: (catatan) => layananBasisData.catatAuditPlugin(catatan),
    periksaKesehatan: () => layananBasisData.periksaKesehatan()
  },
  penyedia: penghubungPenyedia
});
```

Nama modul layanan pada contoh adalah titik integrasi. Gunakan modul nyata dari peladen yang dipakai; jangan membuat layanan autentikasi, basis data, atau penyedia tiruan untuk lingkungan produksi.

## Rute yang tersedia

- `GET /api/planetbintang/plugin/status`: status agregat seluruh 50 plugin.
- `GET /api/planetbintang/plugin/{id_plugin}/status`: status kesiapan satu plugin.
- `/api/planetbintang/plugin/{id_plugin}/{nama_operasi}`: operasi sesuai metode HTTP pada pengaturan plugin.

Rute status menggunakan sesi dan izin baca pusat kendali. Operasi plugin memerlukan autentikasi, otorisasi, dan verifikasi CSRF untuk perubahan. Rahasia penyedia hanya berada di sisi peladen.

## Penghubung penyedia

Setiap operasi nyata harus memiliki fungsi pada `penyedia` dengan kunci `id_plugin:nama_operasi`, atau fungsi di dalam objek `penyedia[id_plugin]`. Fungsi menerima `{ masukan, konteks, plugin, operasi }`. Operasi tanpa penyedia akan menghasilkan HTTP 503; sistem tidak mengaku berhasil jika integrasi belum tersedia.

## Pengujian

Jalankan:

```sh
node Sistem_Server/uji_penghubung_plugin.mjs
node √_PLUGIN_PLANETBINTANG/uji_registri.mjs
```

Pengujian memeriksa jumlah plugin, status agregat, status DNS, penolakan operasi tanpa penyedia, dan penerusan rute lama.

## Batas penerapan

Berkas penghubung telah disiapkan untuk dipasang pada peladen utama. Backend baru benar-benar aktif setelah penangan ini dipakai oleh peladen HTTP yang berjalan dan layanan keamanan, basis data, serta adaptor penyedia nyata dikonfigurasi. GitHub Pages hanya menyajikan antarmuka statis dan tidak menjalankan kode peladen.

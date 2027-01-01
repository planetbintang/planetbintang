# Penghubung plugin untuk Sistem Server

Berkas `penghubung_plugin.js` menyediakan penghubung Fetch API dari Sistem Server ke registri 50 plugin.

## Pemasangan

Buat penghubung ketika server dimulai dengan dependensi nyata dari sistem keamanan:

```js
import { buatPenghubungPlugin } from "./Penghubung_Server/penghubung_plugin.js";

const penghubungPlugin = buatPenghubungPlugin({
  autentikasi: (request) => layananSesi.verifikasi(request),
  otorisasi: (sesi, konteks) => layananIzin.periksa(sesi, konteks),
  catatAudit: (catatan) => layananAudit.simpan(catatan),
  verifikasiCsrf: (request, sesi) => layananCsrf.verifikasi(request, sesi),
  asalDiizinkan: ["https://planetbintang.com"],
  penangan: penghubungPenyediaPlugin
});
```

Di pengendali permintaan utama, teruskan rute plugin sebelum rute umum:

```js
const hasilPlugin = await penghubungPlugin.tangani(request);
if (hasilPlugin) return hasilPlugin;
```

Peta `penghubungPenyediaPlugin` harus berisi fungsi nyata dengan kunci `id_plugin:nama_operasi`. Contoh: `plugin_11_pengelola_dns:daftar_rekaman_dns`.

Pasang `verifikasiCsrf` dan `layananCsrf.verifikasi(request, sesi)` untuk semua operasi perubahan. Jangan mengganti autentikasi, otorisasi, audit, perlindungan CSRF, atau penangan penyedia dengan fungsi kosong. Jangan memasukkan kunci API pada kode klien. Bila layanan penyedia belum tersedia, gerbang mengembalikan HTTP 503 dan panel menampilkan status belum tersambung.

## Status

Penghubung kode tersedia. Server produksi belum dapat dinyatakan tersambung sampai pengendali utama memanggil penghubung ini dan layanan sesi, izin, audit, serta penyedia telah dipasangkan.

# PB Root Bus

PB Root Bus adalah jalur komunikasi internal inti untuk menyatukan komponen PlanetBintang melalui PB Protocol. Pusat identitas sistem adalah PLANETBINTANG; nama skema komunikasi internal adalah `pb://`.

## Tanggung jawab
- Menjadi pintu integrasi internal di atas PB Router yang sudah tersedia.
- Menjaga daftar komponen, jenis layanan, alamat, status, dan kapabilitas.
- Meneruskan permintaan ke PB Router dan PB Executor.
- Membatasi ukuran muatan dan waktu pemrosesan.
- Menolak alamat internal yang tidak memakai skema `pb://`.
- Mempertahankan protokol eksternal seperti `https://`, `http://`, `file:///`, FTP, dan SMB sebagai skema terpisah.

## Integrasi backend

```js
import { PBExecutor } from "../engine/executor.js";
import { PBRouter } from "../engine/router.js";
import { PBRootBus } from "./index.js";

const executor = new PBExecutor(dispatcher, { concurrency: 4, maxQueue: 100 });
const router = new PBRouter(executor);
router.register("pb://inti/status", {
  type: "planetbintang.status",
  requiredCapabilities: ["sistem.baca"]
});

const rootBus = new PBRootBus({
  router,
  config: {
    maxPayloadBytes: 1048576,
    requestTimeoutMs: 15000,
    requireCapability: true
  }
});
rootBus.daftarkanKomponen({
  id: "planetbintang.inti",
  jenis: "pusat.sistem",
  alamat: "pb://inti/status",
  kapabilitas: ["sistem.baca"]
});
rootBus.mulai();
const status = await rootBus.kirim(
  "pb://inti/status",
  { sumber: "pusat-planetbintang" },
  { id: "operator", capabilities: ["sistem.baca"] }
);
```

## Batas integrasi

Root Bus tidak menganggap semua layanan sudah tersambung hanya karena tercatat. Setiap layanan harus didaftarkan eksplisit pada PB Router dan diberikan handler melalui PB Dispatcher. Koneksi database, penyimpanan, jaringan, kernel, dan layanan lain harus dipasang melalui adapter backend yang sah. Jangan menaruh token, kata sandi, atau kunci privat di halaman GitHub Pages.

## Pemeriksaan

Jalankan pengujian pada lingkungan backend JavaScript yang mendukung ES Modules dan Web Crypto/TextEncoder. Uji status berhenti, skema salah, kapabilitas kosong, muatan berlebih, rute tidak dikenal, batas waktu, serta permintaan berhasil.

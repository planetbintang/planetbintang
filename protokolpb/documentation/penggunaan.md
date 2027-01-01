# Menjalankan Protokol PB secara langsung

Protokol PB tidak memerlukan GitHub Actions atau Workflow. Komponen JavaScript dapat dipasang ke server Node.js atau runtime yang mendukung Fetch API.

## 1. Pasang dispatcher dan otorisasi

```js
import { PBDispatcher } from "../engine/dispatcher.js";
import { buatPenanganHTTP } from "../runtime/adapter.js";
import { buatOtorisasiPB } from "../core/capabilities.js";
import { buatPesanPB } from "../core/message.js";

const dispatcher = new PBDispatcher({
  timeoutMs: 15000,
  maxPayloadBytes: 1024 * 1024,
  authorize: buatOtorisasiPB()
});

dispatcher.register("sistem.status", async (_payload, context) => ({
  protocol: "PB/1.0",
  status: "aktif",
  requestId: context.requestId
}), { capabilities: ["sistem.baca"] });

const handle = buatPenanganHTTP(dispatcher, {
  authenticate: async (request) => autentikasiSesiDiServer(request),
  allowedOrigins: ["https://planetbintang.github.io"]
});

const pesan = buatPesanPB({
  type: "sistem.status",
  source: "dashboard",
  payload: {}
});
```

Ganti `autentikasiSesiDiServer` dengan pemeriksa sesi milik backend. Jangan menerima identitas pengguna dari payload klien dan jangan menaruh token server di JavaScript publik. Principal hasil autentikasi minimal memiliki `id` atau `sub`, serta daftar `permissions` atau `capabilities`.

## 2. Bentuk pesan

Envelope yang dihasilkan `buatPesanPB` mengikuti kontrak berikut:

```json
{
  "id": "UUID-acak",
  "type": "sistem.status",
  "version": "1.0.0",
  "timestamp": "2026-12-16T00:00:00.000Z",
  "source": "dashboard",
  "payload": {}
}
```

## 3. Batas operasional

- Adapter hanya menerima POST JSON dan preflight OPTIONS.
- Asal browser harus tercantum di daftar izin.
- Otorisasi dilakukan di server untuk setiap kemampuan; default ditolak.
- Ukuran payload dan waktu handler dibatasi.
- Respons tidak menampilkan detail exception internal.
- Proses yang memerlukan database harus memakai adapter penyimpanan backend; GitHub Pages sendiri hanya menyajikan berkas statis.

## 4. Eksekusi tanpa Workflow

Jalankan server aplikasi secara langsung melalui proses layanan yang dikelola administrator (misalnya systemd atau container runtime). Deploy situs statis mengikuti sumber publikasi GitHub Pages yang telah dikonfigurasi; tidak ada workflow yang dibuat atau dijalankan.

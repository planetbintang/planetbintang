# Integrasi dan Kode Sistem — datapost

Kode berikut aktif pada peramban untuk mendaftarkan sistem ke wadah PB.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["datapost"] = {
    nama: "datapost", jenis: "Sistem pengiriman data",
    repositori: "https://github.com/planetbintang/datapost", status: "terdaftar",
    waktu: new Date().toISOString()
  };
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail: pb.sistem["datapost"]}));
})();
window.addEventListener("pb:sistem:terdaftar", e => {
  if (e.detail?.nama) console.info("PB:", e.detail.nama);
});
```

Kode adalah jembatan peristiwa peramban, bukan API backend. Rahasia disimpan di server. Verifikasi asal, izin, cabang, dan validasi sebelum produksi.

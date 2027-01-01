# Integrasi dan Kode Sistem — ptl

Kode JavaScript ini aktif di peramban sebagai jembatan pendaftaran sistem.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["ptl"] = {
    nama: "ptl", jenis: "Sistem PTL",
    repositori: "https://github.com/planetbintang/ptl", status: "terdaftar",
    waktu: new Date().toISOString()
  };
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail: pb.sistem["ptl"]}));
})();
window.addEventListener("pb:sistem:terdaftar", e => {
  if (e.detail && e.detail.nama) console.info("PB:", e.detail.nama);
});
```

Jembatan ini tidak menggantikan API backend. Rahasia harus disimpan di server. Verifikasi asal, izin, cabang, dan validasi data sebelum produksi.

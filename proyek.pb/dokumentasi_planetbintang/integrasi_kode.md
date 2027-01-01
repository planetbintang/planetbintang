# Integrasi dan Kode Sistem — project

Kode JavaScript berikut aktif di peramban untuk mendaftarkan sistem ke objek global PB dan mengirim peristiwa.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["project"] = {
    nama: "project", jenis: "Pengelolaan proyek",
    repositori: "https://github.com/planetbintang/project", status: "terdaftar",
    waktu: new Date().toISOString()
  };
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail: pb.sistem["project"]}));
})();
window.addEventListener("pb:sistem:terdaftar", function (e) {
  if (e.detail && e.detail.nama) console.info("PB terdaftar:", e.detail.nama);
});
```

Kode ini adalah jembatan peristiwa sisi peramban, bukan koneksi backend. Jangan menyimpan rahasia pada kode publik. Uji asal, izin, cabang, dan validasi data sebelum produksi.

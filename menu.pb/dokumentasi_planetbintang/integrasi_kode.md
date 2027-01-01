# Integrasi dan Kode Sistem — menu

Kode berikut aktif di peramban untuk mendaftarkan sistem dan mengirim peristiwa.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["menu"] = {
    nama: "menu", jenis: "Sistem menu dan navigasi",
    repositori: "https://github.com/planetbintang/menu", status: "terdaftar",
    waktu: new Date().toISOString()
  };
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail: pb.sistem["menu"]}));
})();
window.addEventListener("pb:sistem:terdaftar", e => {
  if (e.detail?.nama) console.info("PB:", e.detail.nama);
});
```

Kode ini merupakan jembatan peristiwa peramban, bukan backend. Jangan menaruh token atau kata sandi dalam kode publik. Uji asal, izin, cabang, dan validasi sebelum produksi.

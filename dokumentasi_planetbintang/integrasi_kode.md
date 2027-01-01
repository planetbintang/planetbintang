# Integrasi dan Kode Sistem — pb.planetbintang

Kode berikut aktif di peramban untuk mendaftarkan sistem dan mengirim peristiwa ke wadah PB.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["pb.planetbintang"] = {nama:"pb.planetbintang",jenis:"Sistem inti PB",repositori:"https://github.com/planetbintang/pb.planetbintang",status:"terdaftar",waktu:new Date().toISOString()};
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail:pb.sistem["pb.planetbintang"]}));
})();
window.addEventListener("pb:sistem:terdaftar", e => {if(e.detail && e.detail.nama) console.info("PB:",e.detail.nama);});
```

Jembatan ini tidak menyediakan koneksi jaringan atau API backend. Verifikasi endpoint, autentikasi, otorisasi, dan validasi data sebelum produksi.

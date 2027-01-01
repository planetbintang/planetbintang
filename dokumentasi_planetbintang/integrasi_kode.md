# Integrasi dan Kode Sistem — webaplikasi

Kode JavaScript aktif untuk mendaftarkan sistem pada wadah PlanetBintang:

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["webaplikasi"] = {nama:"webaplikasi",jenis:"Sistem aplikasi web",repositori:"https://github.com/planetbintang/webaplikasi",status:"terdaftar",waktu:new Date().toISOString()};
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail:pb.sistem["webaplikasi"]}));
})();
window.addEventListener("pb:sistem:terdaftar", e => {if(e.detail?.nama) console.info("PB:",e.detail.nama);});
```

Jembatan ini aktif di peramban, bukan API backend. Jangan memasukkan rahasia ke kode publik. Verifikasi asal, izin, cabang, dan validasi sebelum produksi.

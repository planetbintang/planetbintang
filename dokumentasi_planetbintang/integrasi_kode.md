# Integrasi dan Kode Sistem — planetbintang.com

Kode JavaScript aktif pada peramban untuk mendaftarkan sistem ke wadah PB.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["planetbintang.com"] = {nama:"planetbintang.com",jenis:"Sistem domain utama",repositori:"https://github.com/planetbintang/planetbintang.com",status:"terdaftar",waktu:new Date().toISOString()};
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail:pb.sistem["planetbintang.com"]}));
})();
window.addEventListener("pb:sistem:terdaftar", e => {if(e.detail?.nama) console.info("PB:",e.detail.nama);});
```

Kode ini aktif sebagai jembatan peristiwa peramban, bukan backend. Jangan menyimpan rahasia pada kode publik. Verifikasi asal, izin, cabang, dan validasi sebelum produksi.

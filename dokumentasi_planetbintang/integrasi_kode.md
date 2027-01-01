# Integrasi dan Kode Sistem — al.l

Kode JavaScript aktif di peramban untuk mendaftarkan sistem ke wadah PB.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["al.l"] = {nama:"al.l",jenis:"Sistem AL.L",repositori:"https://github.com/planetbintang/al.l",status:"terdaftar",waktu:new Date().toISOString()};
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail:pb.sistem["al.l"]}));
})();
window.addEventListener("pb:sistem:terdaftar", e => {if(e.detail?.nama) console.info("PB:",e.detail.nama);});
```

Kode ini adalah jembatan peristiwa peramban, bukan API backend. Jangan menyimpan rahasia di kode publik. Verifikasi asal, izin, cabang, dan validasi sebelum produksi.

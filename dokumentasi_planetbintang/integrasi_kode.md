# Integrasi dan Kode Sistem — PERUSAHAANBISNIS

Kode berikut aktif di peramban untuk mendaftarkan sistem ke wadah PlanetBintang.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["PERUSAHAANBISNIS"] = {nama:"PERUSAHAANBISNIS",jenis:"Sistem perusahaan dan bisnis",repositori:"https://github.com/planetbintang/PERUSAHAANBISNIS",status:"terdaftar",waktu:new Date().toISOString()};
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail:pb.sistem["PERUSAHAANBISNIS"]}));
})();
window.addEventListener("pb:sistem:terdaftar", e => {if(e.detail?.nama) console.info("PB:",e.detail.nama);});
```

Kode ini hanya jembatan peristiwa peramban, bukan backend. Rahasia harus disimpan di server. Verifikasi izin, asal, cabang, dan validasi sebelum produksi.

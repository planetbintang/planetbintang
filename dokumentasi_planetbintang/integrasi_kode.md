# Integrasi dan Kode Sistem — putihbiru.planetbintang

Kode JavaScript berikut aktif di peramban untuk mendaftarkan repositori ke wadah PB sebagai entri yang perlu diverifikasi.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["putihbiru.planetbintang"] = {nama:"putihbiru.planetbintang",jenis:"Sistem merek PutihBiru",repositori:"https://github.com/planetbintang/putihbiru.planetbintang",status:"perlu_verifikasi",waktu:new Date().toISOString()};
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail:pb.sistem["putihbiru.planetbintang"]}));
})();
window.addEventListener("pb:sistem:terdaftar", e => {if(e.detail?.nama) console.info("PB:",e.detail.nama,e.detail.status);});
```

Kode ini merupakan jembatan peristiwa sisi peramban, bukan backend. Jangan menyimpan rahasia pada kode publik. Verifikasi sumber, izin, dan kontrak data sebelum mengaktifkan integrasi produksi.

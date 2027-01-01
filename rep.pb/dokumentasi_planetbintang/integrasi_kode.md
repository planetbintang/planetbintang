# Integrasi dan Kode Sistem — rep

Kode berikut dapat dijalankan di peramban untuk mendaftarkan identitas sistem dan menerbitkan peristiwa. Koneksi backend dan penyimpanan memerlukan layanan tersendiri.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["rep"] = {
    nama: "rep",
    jenis: "Sistem repositori",
    repositori: "https://github.com/planetbintang/rep",
    status: "terdaftar",
    waktu: new Date().toISOString()
  };
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {
    detail: pb.sistem["rep"]
  }));
})();

window.addEventListener("pb:sistem:terdaftar", function (event) {
  if (event.detail && event.detail.nama) console.info("PlanetBintang:", event.detail.nama);
});
```

Potongan ini aktif sebagai jembatan peristiwa sisi peramban, bukan API backend. Jangan menaruh token atau kata sandi pada kode publik. Verifikasi asal, cabang, izin, dan validasi data sebelum produksi.

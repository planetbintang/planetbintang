# Integrasi dan Kode Sistem — payment

Kode berikut dapat dijalankan di peramban untuk mendaftarkan identitas sistem dan menerbitkan peristiwa. Koneksi backend dan penyimpanan memerlukan layanan tersendiri.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["payment"] = {
    nama: "payment",
    jenis: "Sistem pembayaran",
    repositori: "https://github.com/planetbintang/payment",
    status: "terdaftar",
    waktu: new Date().toISOString()
  };
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {
    detail: pb.sistem["payment"]
  }));
})();

window.addEventListener("pb:sistem:terdaftar", function (event) {
  if (event.detail && event.detail.nama) console.info("PlanetBintang:", event.detail.nama);
});
```

Potongan ini aktif sebagai jembatan peristiwa sisi peramban, bukan API backend. Jangan menaruh token atau kata sandi pada kode publik. Verifikasi asal, cabang, izin, dan validasi data sebelum produksi.

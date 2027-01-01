# Integrasi dan Kode Sistem — myapp

Kode JavaScript berikut aktif di peramban untuk mendaftarkan sistem dan menerbitkan peristiwa.

```javascript
(function () {
  "use strict";
  const pb = window.PB = window.PB || {};
  pb.sistem = pb.sistem || {};
  pb.sistem["myapp"] = {
    nama: "myapp", jenis: "Aplikasi utama",
    repositori: "https://github.com/planetbintang/myapp", status: "terdaftar",
    waktu: new Date().toISOString()
  };
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {detail: pb.sistem["myapp"]}));
})();
window.addEventListener("pb:sistem:terdaftar", e => {
  if (e.detail && e.detail.nama) console.info("PB:", e.detail.nama);
});
```

Jembatan ini berjalan di peramban, bukan API backend. Jangan menyimpan rahasia di kode publik. Verifikasi asal, cabang, izin, dan validasi data sebelum produksi.

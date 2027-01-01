# Integrasi dan Kode Sistem — hubcodepanel

Repositori: `planetbintang/hubcodepanel`  
Sasaran: **PlanetBintang PutihBiru**

## Kontrak integrasi

Gunakan pengenal repositori `hubcodepanel` dan alamat kanonis `https://github.com/planetbintang/hubcodepanel`. Potongan berikut merupakan JavaScript yang dapat dijalankan pada halaman web untuk mendaftarkan identitas sistem dan mengirim peristiwa kesiapan ke wadah PlanetBintang. Potongan ini tidak menggantikan API backend atau autentikasi.

## Kode pendaftaran sistem

```javascript
(function () {
  "use strict";
  const planetBintang = window.PB = window.PB || {};
  planetBintang.sistem = planetBintang.sistem || {};
  planetBintang.sistem["hubcodepanel"] = {
    nama: "hubcodepanel",
    repositori: "https://github.com/planetbintang/hubcodepanel",
    status: "terdaftar",
    waktuPendaftaran: new Date().toISOString()
  };
  window.dispatchEvent(new CustomEvent("pb:sistem:terdaftar", {
    detail: planetBintang.sistem["hubcodepanel"]
  }));
})();
```

## Kode penerima peristiwa

```javascript
window.addEventListener("pb:sistem:terdaftar", function (peristiwa) {
  const sistem = peristiwa.detail;
  if (!sistem || !sistem.nama || !sistem.repositori) return;
  console.info("Sistem PlanetBintang terdaftar:", sistem.nama);
});
```

## Pemeriksaan sebelum produksi

- Pastikan skrip dimuat hanya sekali.
- Verifikasi asal repositori dan cabang rilis.
- Hubungkan API melalui backend yang memiliki autentikasi; jangan menaruh token di JavaScript publik.
- Validasi setiap masukan dan keluaran.
- Uji kegagalan jaringan, izin ditolak, dan respons tidak valid.
- Kode di atas aktif sebagai jembatan peristiwa pada peramban; koneksi data, penyimpanan, dan operasi tulis memerlukan layanan tersendiri.

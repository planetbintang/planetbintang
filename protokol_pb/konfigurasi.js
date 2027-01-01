/* Konfigurasi pusat Protokol PB PlanetBintang. */
(function (akar) {
  "use strict";
  const konfigurasi = Object.freeze({
    nama: "Protokol PB",
    versi: "1.0.0",
    skema: "pb",
    skemaPeramban: "web+pb",
    domainUtama: "planetbintang.github.io",
    alamatDasar: "https://planetbintang.github.io",
    jalurPengarah: "/protokol_pb/",
    cabangSumber: "io",
    bahasa: "id",
    lingkungan: "produksi",
    pengaturan: Object.freeze({
      wajibHttps: true,
      izinkanSubdomain: false,
      izinkanPortKhusus: false,
      izinkanKredensial: false,
      pertahankanKueri: true,
      pertahankanFragmen: true,
      batasPanjangAlamat: 2048,
      batasPengalihan: 1
    })
  });
  akar.PB_KONFIGURASI = konfigurasi;
})(typeof window !== "undefined" ? window : globalThis);

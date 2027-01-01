/* Pemeriksaan konfigurasi dan kesiapan komponen PB. */
(function (akar) {
  "use strict";
  function periksa() {
    const hasil = [];
    const tambah = (nama, lulus, keterangan) => hasil.push({ nama, lulus: Boolean(lulus), keterangan });
    tambah("Konfigurasi pusat", Boolean(akar.PB_KONFIGURASI), "Konfigurasi utama tersedia.");
    tambah("Registri layanan", Array.isArray(akar.PB_LAYANAN), "Daftar tujuan dapat dibaca.");
    tambah("Aturan alamat", Boolean(akar.PB_ATURAN_ALAMAT), "Pengurai alamat tersedia.");
    tambah("Kebijakan keamanan", Boolean(akar.PB_KEBIJAKAN_KEAMANAN), "Aturan keamanan tersedia.");
    tambah("Pemetaan rute", Boolean(akar.PB_PEMETAAN_RUTE), "Pemetaan jalur tersedia.");
    return Object.freeze({
      nama: "Pemeriksaan Protokol PB",
      waktu: new Date().toISOString(),
      siap: hasil.every(item => item.lulus),
      pemeriksaan: hasil
    });
  }
  akar.PB_PEMERIKSAAN = Object.freeze({ periksa });
})(typeof window !== "undefined" ? window : globalThis);

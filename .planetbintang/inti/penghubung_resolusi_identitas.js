/* Penghubung integrasi identitas, Protokol PB, dan registri layanan. */
(function (global) {
  "use strict";

  const mesin = global.PBResolusi;
  if (!mesin) {
    const kegagalan = Object.freeze({ status: "GAGAL", alasan: "MESIN_RESOLUSI_TIDAK_DIMUAT" });
    global.PBIdentitasStatus = kegagalan;
    if (global.dispatchEvent && typeof global.CustomEvent === "function") {
      global.dispatchEvent(new CustomEvent("pb:identitas:gagal", { detail: kegagalan }));
    }
    return;
  }

  const PB = global.PB || (global.PB = {});
  const namaLayanan = "RESOLUSI_IDENTITAS";
  const pemeriksaan = mesin.periksa();
  const layanan = Object.freeze({
    nama: namaLayanan,
    versi: mesin.versi,
    status: pemeriksaan.status,
    alamat: mesin.alamat.uraikan,
    akar: mesin.akar,
    biner: mesin.biner,
    aritmetika: mesin.aritmetika,
    periksa: mesin.periksa
  });

  function daftarkan() {
    if (typeof PB.daftarkanLayanan !== "function") return false;
    try {
      PB.daftarkanLayanan({
        nama: namaLayanan,
        versi: mesin.versi,
        status: pemeriksaan.status,
        catatan: "Resolusi alias titik, titik dua, alamat web, domain, GitHub, dan skema pb."
      });
      return true;
    } catch (kesalahan) {
      if (global.console && typeof global.console.warn === "function") {
        global.console.warn("[PB IDENTITAS] Registrasi layanan tidak tersedia:", kesalahan);
      }
      return false;
    }
  }

  try {
    if (!PB.identitas) {
      Object.defineProperty(PB, "identitas", {
        value: layanan,
        enumerable: true,
        configurable: false,
        writable: false
      });
    }
  } catch (kesalahan) {
    if (global.console && typeof global.console.warn === "function") {
      global.console.warn("[PB IDENTITAS] Ruang nama lama tidak dapat diperluas:", kesalahan);
    }
  }

  const status = Object.freeze({
    status: pemeriksaan.status,
    versi: mesin.versi,
    layanan: namaLayanan,
    registrasi: daftarkan(),
    pemeriksaan: pemeriksaan.pemeriksaan,
    waktu: new Date().toISOString()
  });
  global.PBIdentitasStatus = status;

  if (global.document && global.document.documentElement) {
    global.document.documentElement.dataset.pbIdentitas = status.status.toLowerCase();
    global.document.documentElement.dataset.pbVersiIdentitas = mesin.versi;
  }
  if (global.dispatchEvent && typeof global.CustomEvent === "function") {
    global.dispatchEvent(new CustomEvent("pb:identitas:siap", { detail: status }));
  }
})(typeof globalThis !== "undefined" ? globalThis : window);

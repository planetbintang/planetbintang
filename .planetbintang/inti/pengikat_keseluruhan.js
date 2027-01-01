/* Pengikat keseluruhan PlanetBintang.
 * Menyatukan protokol, mesin akar, integrasi, registri, layanan, peta repositori,
 * penyimpanan peramban, dan seluruh pengujian dalam satu pemeriksaan runtime.
 * Tidak mengganti atau menghapus mesin yang sudah ada.
 */
(function (akar) {
  "use strict";

  const PB = akar.PB || (akar.PB = {});
  const NAMA = "PENGIKAT_KESELURUHAN_PLANETBINTANG";
  const VERSI = "1.0.0";
  const waktu = () => new Date().toISOString();
  let hasilTerakhir = null;
  let proses = null;

  const definisi = [
    { id: "pengikat_keseluruhan", nama: "Pengikat Keseluruhan", dependensi: ["mesin_akar", "protokol_pb", "mesin_integrasi", "mesin_layanan_terpadu", "pemetaan_repositori"] },
    { id: "penyimpanan_peramban", nama: "Penyimpanan Peramban", dependensi: ["mesin_akar"] },
    { id: "antarmuka_ai", nama: "Antarmuka Kecerdasan Buatan", dependensi: ["protokol_pb"] },
    { id: "pengujian_keseluruhan", nama: "Pengujian Keseluruhan", dependensi: ["pengikat_keseluruhan"] }
  ];

  function pasangRegistri() {
    const registri = PB.registriSistem;
    if (!registri) return false;
    if (typeof registri.muatInti === "function") registri.muatInti();
    const dasar = [
      { id: "mesin_integrasi", nama: "Mesin Integrasi", jalur: ".planetbintang/inti/mesin_integrasi.js", dependensi: ["mesin_akar", "protokol_pb"] },
      { id: "mesin_layanan_terpadu", nama: "Mesin Layanan Terpadu", jalur: ".planetbintang/layanan/mesin_layanan_terpadu.js", dependensi: ["mesin_akar", "protokol_pb", "mesin_integrasi"] },
      { id: "pemetaan_repositori", nama: "Pemetaan Repositori", jalur: ".planetbintang/layanan/pemetaan_repositori.js", dependensi: ["mesin_layanan_terpadu"] }
    ];
    for (const item of dasar.concat(definisi.map(x => ({ ...x, jalur: filePath })))) {
      if (!registri.ambil(item.id)) {
        registri.daftar({ ...item, versi: VERSI, status: "AKTIF", keterangan: "Terhubung oleh pengikat keseluruhan PlanetBintang." });
      }
    }
    return true;
  }

  function periksaKomponen() {
    const registri = PB.registriSistem;
    const layanan = PB.layananTerpadu;
    const peta = PB.pemetaanRepositori;
    const data = akar.PBMesinData;
    const komponen = [
      { id: "protokol_pb", nama: "Protokol PB", siap: !!(PB.versi && typeof PB.uraiAlamat === "function" && typeof PB.daftarkanLayanan === "function") },
      { id: "mesin_akar", nama: "Mesin Akar", siap: !!(PB.akar && PB.akar.biner && PB.akar.aritmetika && PB.akar.alamat) },
      { id: "mesin_integrasi", nama: "Mesin Integrasi", siap: !!(PB.integrasi && PB.integrasi.layanan && PB.integrasi.kesehatan) },
      { id: "registri_sistem", nama: "Registri Sistem", siap: !!(registri && typeof registri.periksa === "function") },
      { id: "mesin_layanan_terpadu", nama: "Mesin Layanan Terpadu", siap: !!(layanan && typeof layanan.jalankan === "function" && layanan.daftarLayanan().length === 124) },
      { id: "pemetaan_repositori", nama: "Pemetaan Repositori", siap: !!(peta && typeof peta.statistik === "function" && typeof peta.kesehatan === "function") },
      { id: "penyimpanan_peramban", nama: "Penyimpanan Peramban", siap: typeof akar.indexedDB !== "undefined" },
      { id: "antarmuka_ai", nama: "Antarmuka AI", siap: !!(akar.document && akar.document.querySelector('script[src="./mesin_ai/mesin.js"]')) }
    ];
    return komponen.map(x => Object.freeze({ ...x, status: x.siap ? "SIAP" : "BELUM_TERHUBUNG" }));
  }

  async function jalankan() {
    if (proses) return proses;
    proses = (async () => {
      const waktuMulai = waktu();
      const kesalahan = [];
      pasangRegistri();

      const komponen = periksaKomponen();
      const hasilAkar = typeof PB.jalankanPengujian === "function" ? PB.jalankanPengujian() : null;
      const hasilIntegrasi = akar.PBIntegrasiUji && typeof akar.PBIntegrasiUji.jalankan === "function"
        ? akar.PBIntegrasiUji.jalankan() : null;
      const hasilLayanan = typeof PB.ujiLayananTerpadu === "function"
        ? await (PB.prosesUjiLayanan || PB.hasilUjiLayanan || PB.ujiLayananTerpadu()) : PB.hasilUjiLayanan || null;

      const registri = PB.registriSistem ? PB.registriSistem.periksa() : null;
      const kesehatanLayanan = PB.layananTerpadu ? PB.layananTerpadu.kesehatan() : null;
      const kesehatanPeta = PB.pemetaanRepositori ? PB.pemetaanRepositori.kesehatan() : null;
      const statistikPeta = PB.pemetaanRepositori ? PB.pemetaanRepositori.statistik() : null;

      const kelompokUji = [hasilAkar, hasilIntegrasi, hasilLayanan].filter(Boolean);
      for (const kelompok of kelompokUji) {
        if (kelompok.gagal > 0) kesalahan.push("Ada pengujian yang gagal: " + kelompok.gagal);
      }
      const komponenBelumSiap = komponen.filter(x => !x.siap);
      if (registri && registri.status !== "LULUS") kesalahan.push("Registri sistem memerlukan pemeriksaan.");
      if (kesehatanLayanan && !kesehatanLayanan.sehat) kesalahan.push("Kesehatan layanan tidak lulus.");
      if (kesehatanPeta && !kesehatanPeta.sehat) kesalahan.push("Pemetaan repositori tidak sehat.");

      const jumlahUji = kelompokUji.reduce((n, x) => n + (x.jumlah || 0), 0);
      const lulusUji = kelompokUji.reduce((n, x) => n + (x.lulus || 0), 0);
      const gagalUji = kelompokUji.reduce((n, x) => n + (x.gagal || 0), 0);
      const hasil = Object.freeze({
        nama: NAMA,
        versi: VERSI,
        repositori: "planetbintang/planetbintang.github.io",
        cabang: "io",
        waktuMulai,
        waktuSelesai: waktu(),
        status: kesalahan.length ? "PERLU_PEMERIKSAAN" : "TERINTEGRASI",
        lapisanProtokol: PB.konfigurasi ? PB.konfigurasi.lapisan.length : 0,
        jumlahLayanan: PB.layananTerpadu ? PB.layananTerpadu.daftarLayanan().length : 0,
        komponen,
        komponenBelumSiap,
        pengujian: { jumlah: jumlahUji, lulus: lulusUji, gagal: gagalUji },
        hasilAkar,
        hasilIntegrasi,
        hasilLayanan,
        registri,
        kesehatanLayanan,
        kesehatanPeta,
        statistikPeta,
        batasan: [
          "Layanan eksternal memerlukan adaptor dan endpoint nyata.",
          "GitHub Pages tidak menyediakan basis data bersama atau penyimpanan rahasia sisi server.",
          "Status SIAP menunjukkan pemeriksaan sisi peramban, bukan bukti koneksi penyedia eksternal."
        ]
      });
      hasilTerakhir = hasil;
      PB.hasilKeseluruhan = hasil;
      if (akar.document) {
        const status = akar.document.getElementById("statusSistem");
        if (status) {
          status.dataset.integrasi = hasil.status;
          status.dataset.pengujian = gagalUji ? "GAGAL" : "LULUS";
          const penanda = " · PB KESELURUHAN " + hasil.status + " · UJI " + lulusUji + "/" + jumlahUji;
          if (!status.textContent.includes("PB KESELURUHAN")) status.textContent += penanda;
        }
      }
      if (typeof akar.dispatchEvent === "function" && typeof akar.CustomEvent === "function") {
        akar.dispatchEvent(new CustomEvent("pb:keseluruhan:siap", { detail: hasil }));
      }
      if (akar.console && typeof akar.console.info === "function") akar.console.info("[PLANETBINTANG] Pemeriksaan keseluruhan", hasil);
      proses = null;
      return hasil;
    })().catch(galat => {
      proses = null;
      PB.kesalahanKeseluruhan = String(galat && galat.message || galat);
      throw galat;
    });
    return proses;
  }

  const api = Object.freeze({
    nama: NAMA,
    versi: VERSI,
    definisi: Object.freeze(definisi.map(x => Object.freeze({ ...x, dependensi: Object.freeze(x.dependensi.slice()) }))),
    periksaKomponen,
    jalankan,
    ringkasan: () => hasilTerakhir
  });
  PB.keseluruhan = api;

  if (typeof akar.addEventListener === "function" && akar.document) {
    const mulai = () => jalankan().catch(galat => {
      const status = akar.document.getElementById("statusSistem");
      if (status) status.dataset.integrasi = "GAGAL";
      if (akar.console) akar.console.error("[PLANETBINTANG] Pengikatan keseluruhan gagal.", galat);
    });
    if (akar.document.readyState === "loading") akar.document.addEventListener("DOMContentLoaded", mulai, { once: true });
    else mulai();
  }
})(typeof globalThis !== "undefined" ? globalThis : window);

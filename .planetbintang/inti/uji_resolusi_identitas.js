/* UJI OTOMATIS MESIN RESOLUSI IDENTITAS PLANETBINTANG */
(function (global) {
  "use strict";
  const mesin = global.PBResolusi;
  if (!mesin) throw new Error("Mesin resolusi belum dimuat.");
  const kasus = [
    ["titik", () => mesin.alamat.uraikan(".").nama === "web"],
    ["titik dua", () => mesin.alamat.uraikan(":").nama === "web"],
    ["akar polos", () => mesin.alamat.uraikan("planetbintang/planetbintang.github.io").tujuan === mesin.akar.web],
    ["protokol web", () => mesin.alamat.uraikan("pb://planetbintang.github.io").nama === "web"],
    ["protokol domain", () => mesin.alamat.uraikan("pb://planetbintang.com").nama === "domain"],
    ["nama domain", () => mesin.alamat.uraikan("pb://com.planetbintang").tujuan === mesin.akar.domain],
    ["alamat domain bertitik", () => mesin.alamat.uraikan("https://planetbintang.com/.com").jalur === ""],
    ["pemilik GitHub", () => mesin.alamat.uraikan("https://github.com/planetbintang").nama === "pemilik"],
    ["repositori GitHub", () => mesin.alamat.uraikan("https://github.com/planetbintang/planetbintang.github.io").nama === "repositori"],
    ["biner bolak balik", () => mesin.biner.dariBiner(mesin.biner.keBiner(2026)) === 2026],
    ["penjumlahan biner", () => mesin.biner.tambah("1111", "0001").hasil === "10000"],
    ["aritmetika", () => mesin.aritmetika("kali", 12, 12) === 144],
    ["alfabet", () => mesin.identitas.alfabet.length === 52],
    ["angka", () => mesin.identitas.angka.length === 10]
  ];
  const hasil = kasus.map(([nama, uji]) => {
    try { return { nama, status: uji() ? "LULUS" : "GAGAL" }; }
    catch (kesalahan) { return { nama, status: "GAGAL", pesan: kesalahan.message }; }
  });
  const ringkasan = Object.freeze({
    status: hasil.every(x => x.status === "LULUS") ? "LULUS" : "GAGAL",
    jumlah: hasil.length,
    lulus: hasil.filter(x => x.status === "LULUS").length,
    gagal: hasil.filter(x => x.status !== "LULUS").length,
    hasil
  });
  global.PBResolusiHasilUji = ringkasan;
  global.dispatchEvent && typeof global.CustomEvent === "function" &&
    global.dispatchEvent(new CustomEvent("pb:resolusi:uji", { detail: ringkasan }));
})(typeof globalThis !== "undefined" ? globalThis : window);

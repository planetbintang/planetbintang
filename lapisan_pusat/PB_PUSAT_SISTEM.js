/* PB PUSAT SISTEM √ · INDEKS LAPISAN */
"use strict";
(() => {
  const dataPusat = Object.freeze({
    simbol_pusat: "√",
    jumlah_titik: 1266,
    jumlah_garis_bawah: 629,
    jumlah_total: 1895,
    jumlah_berkas_sumber: 8,
    lapisan: Object.freeze([
      { nama: "Lapisan titik", simbol: ".", alamat: ".PB_LAPISAN_TITIK.css" },
      { nama: "Lapisan garis bawah", simbol: "_", alamat: "_PB_LAPISAN_GARIS.css" }
    ])
  });
  const angkaIndonesia = (angka) =>
    new Intl.NumberFormat("id-ID").format(angka);
  const isiJumlah = (pemilih, angka) => {
    const unsur = document.querySelector(pemilih);
    if (unsur) unsur.textContent = angkaIndonesia(angka);
  };
  const periksaLapisan = () => {
    const simpul = document.querySelector(".pusat");
    if (!simpul) return false;
    simpul.dataset.pusat = dataPusat.simbol_pusat;
    simpul.dataset.lapisan = String(dataPusat.lapisan.length);
    return true;
  };
  const tampilkanIndeks = () => {
    isiJumlah("[data-jumlah-titik]", dataPusat.jumlah_titik);
    isiJumlah("[data-jumlah-garis]", dataPusat.jumlah_garis_bawah);
  };
  const tandaiTautan = () => {
    document.querySelectorAll(".detail a").forEach((tautan) => {
      tautan.setAttribute("rel", "noopener");
    });
  };
  const aktifkanPusat = () => {
    tampilkanIndeks();
    periksaLapisan();
    tandaiTautan();
    document.documentElement.dataset.pbPusat = "aktif";
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", aktifkanPusat, { once: true });
  } else {
    aktifkanPusat();
  }
  window.PB_PUSAT_LAPISAN = Object.freeze({
    data: dataPusat,
    aktif: periksaLapisan
  });
})();
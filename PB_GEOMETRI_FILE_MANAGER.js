"use strict";
(() => {
  const cari = document.getElementById("cari");
  const kartu = Array.from(document.querySelectorAll(".kartu"));
  const tombolFilter = Array.from(document.querySelectorAll("[data-filter]"));
  const pesan = document.getElementById("pesan");
  let filterAktif = "semua";
  function cocok(teks, kata) {
    return teks.toLocaleLowerCase("id").includes(kata.toLocaleLowerCase("id"));
  }
  function saringKatalog() {
    const kata = cari.value.trim();
    kartu.forEach((item) => {
      const kategori = item.dataset.category || "";
      const nama = item.dataset.search || item.textContent;
      const sesuaiKategori = filterAktif === "semua" || kategori === filterAktif;
      const sesuaiKata = !kata || cocok(nama, kata);
      item.hidden = !(sesuaiKategori && sesuaiKata);
    });
  }
  tombolFilter.forEach((tombol) => {
    tombol.addEventListener("click", () => {
      filterAktif = tombol.dataset.filter;
      tombolFilter.forEach((item) => item.classList.toggle("aktif", item === tombol));
      saringKatalog();
    });
  });
  cari.addEventListener("input", saringKatalog);
  async function salinSimbol(nilai) {
    try {
      await navigator.clipboard.writeText(nilai);
      pesan.textContent = "Simbol " + nilai + " berhasil disalin.";
    } catch (galat) {
      const bidang = document.createElement("textarea");
      bidang.value = nilai;
      bidang.setAttribute("readonly", "");
      bidang.style.position = "fixed";
      bidang.style.opacity = "0";
      document.body.appendChild(bidang);
      bidang.select();
      const berhasil = document.execCommand("copy");
      bidang.remove();
      pesan.textContent = berhasil ? "Simbol " + nilai + " berhasil disalin." : "Salin manual: " + nilai;
    }
  }
  document.querySelectorAll("[data-copy]").forEach((tombol) => {
    tombol.addEventListener("click", () => salinSimbol(tombol.dataset.copy));
  });
  document.querySelectorAll(".kartu").forEach((item) => {
    item.addEventListener("keydown", (peristiwa) => {
      if (peristiwa.key === "Enter") {
        const tombol = item.querySelector("[data-copy]");
        if (tombol) tombol.click();
      }
    });
  });
  saringKatalog();
  document.documentElement.dataset.pbGeometri = "aktif";
  pesan.textContent = "Katalog geometri siap digunakan. Pilih simbol untuk menyalinnya.";
})();

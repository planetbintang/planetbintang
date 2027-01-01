"use strict";
const simpul = (pilihan) => document.querySelector(pilihan);
const tombolMenu = simpul("#tombol_menu");
const navigasi = simpul("#navigasi");
const tautan = [...document.querySelectorAll(".navigasi a")];
function ubahMenu() {
  if (!tombolMenu || !navigasi) return;
  const terbuka = navigasi.classList.toggle("buka");
  tombolMenu.setAttribute("aria-expanded", String(terbuka));
  tombolMenu.textContent = terbuka ? "Tutup" : "Menu";
}
function tutupMenu() {
  if (!tombolMenu || !navigasi) return;
  navigasi.classList.remove("buka");
  tombolMenu.setAttribute("aria-expanded", "false");
  tombolMenu.textContent = "Menu";
}
function tandaiTautan() {
  const bagian = location.hash || "#beranda";
  tautan.forEach((item) => {
    if (item.getAttribute("href") === bagian) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
}
function siapkanNavigasi() {
  if (tombolMenu) tombolMenu.addEventListener("click", ubahMenu);
  tautan.forEach((item) => item.addEventListener("click", tutupMenu));
  window.addEventListener("hashchange", tandaiTautan);
  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) tutupMenu();
  });
  tandaiTautan();
}
function siapkanTahun() {
  const tahun = new Date().getFullYear();
  const kaki = document.querySelector("footer");
  if (kaki) kaki.setAttribute("data-tahun", String(tahun));
}
function mulaiAntarmuka() {
  siapkanNavigasi();
  siapkanTahun();
  document.documentElement.classList.add("siap");
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mulaiAntarmuka, { once: true });
} else {
  mulaiAntarmuka();
}

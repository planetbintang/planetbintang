"use strict";
const cari = (pemilih) => document.querySelector(pemilih);
const tombol = cari("#tombol_menu");
const navigasi = cari("#navigasi");
const tautan = Array.from(document.querySelectorAll(".navigasi a"));
function menuBalik() {
 if (!tombol || !navigasi) return;
 const aktif = navigasi.classList.toggle("buka");
 tombol.setAttribute("aria-expanded", String(aktif));
 tombol.textContent = aktif ? "Tutup" : "Menu";
}
function menuTutup() {
 if (!tombol || !navigasi) return;
 navigasi.classList.remove("buka");
 tombol.setAttribute("aria-expanded", "false");
 tombol.textContent = "Menu";
}
function tautanAktif() {
 const tujuan = location.hash || "#beranda";
 tautan.forEach((item) => {
  if (item.getAttribute("href") === tujuan) item.setAttribute("aria-current", "page");
  else item.removeAttribute("aria-current");
 });
}
function pasangNavigasi() {
 if (tombol) tombol.addEventListener("click", menuBalik);
 tautan.forEach((item) => item.addEventListener("click", menuTutup));
 window.addEventListener("hashchange", tautanAktif);
 window.addEventListener("resize", () => {
  if (window.innerWidth > 700) menuTutup();
 });
 tautanAktif();
}
function pasangIdentitas() {
 const kaki = document.querySelector("footer");
 if (kaki) kaki.dataset.tahun = String(new Date().getFullYear());
 document.documentElement.classList.add("siap");
}
function mulai() {
 pasangNavigasi();
 pasangIdentitas();
}
if (document.readyState === "loading") {
 document.addEventListener("DOMContentLoaded", mulai, {once:true});
} else {
 mulai();
}

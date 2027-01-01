"use strict";
(() => {
  const skrip = document.currentScript;
  const namaRepositori = skrip && skrip.dataset.repositori;
  if (!namaRepositori || window.__PB_PENGHUBUNG_AKTIF__) return;
  window.__PB_PENGHUBUNG_AKTIF__ = true;
  const pemilik = "planetbintang";
  const pusat = "https://github.com/planetbintang/pb_/blob/io/PB_PUSAT_SISTEM.html";
  const github = "https://github.com/" + pemilik + "/" + encodeURIComponent(namaRepositori);
  const petaUrl = "https://raw.githubusercontent.com/planetbintang/pb_/io/PB_PETA_INTEGRASI.json";
  const buat = (tag, isi, kelas) => {
    const e = document.createElement(tag);
    if (isi) e.textContent = isi;
    if (kelas) e.className = kelas;
    return e;
  };
  function pasang() {
    if (document.getElementById("pb-penghubung")) return;
    const gaya = buat("style");
    gaya.textContent = "#pb-penghubung{font:14px Arial,sans-serif;color:#153b68;background:#fff;border:1px solid #c9ddf4;border-radius:13px;padding:13px;margin:12px auto;max-width:1400px;box-shadow:0 4px 18px #123b6312}#pb-penghubung .pb-baris{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}#pb-penghubung .pb-tautan{display:flex;gap:8px;flex-wrap:wrap}#pb-penghubung a{color:#075eae;background:#edf6ff;border:1px solid #c9ddf4;border-radius:8px;padding:8px 11px;text-decoration:none;font-weight:700}#pb-penghubung a:focus,#pb-penghubung a:hover{background:#dceeff;outline:2px solid #78b8f2}#pb-penghubung small{color:#5b7592}#pb-penghubung .pb-status{font-size:12px;color:#53708f}";
    document.head.append(gaya);
    const wadah = buat("nav");
    wadah.id = "pb-penghubung";
    wadah.setAttribute("aria-label", "Navigasi pusat planetbintang");
    const baris = buat("div", null, "pb-baris");
    const identitas = buat("div");
    const judul = buat("strong", "√ planetbintang · " + namaRepositori);
    const status = buat("div", "Penghubung pusat siap", "pb-status");
    identitas.append(judul, buat("br"), status);
    const tautan = buat("div", null, "pb-tautan");
    const daftar = [
      ["Pusat √", pusat],
      ["Filemanager √", pusat + "#filemanager-direktori"],
      ["Indeks direktori", "https://github.com/planetbintang/pb_/blob/io/PB_INDEKS_DIREKTORI.json"],
      ["Peta modul", "https://github.com/planetbintang/pb_/blob/io/PB_PETA_INTEGRASI.json"],
      ["Repositori", github],
      ["Berkas repositori", github]
    ];
    daftar.forEach(([label, url]) => {
      const a = buat("a", label);
      a.href = url;
      a.rel = "noopener";
      a.target = "_blank";
      tautan.append(a);
    });
    baris.append(identitas, tautan);
    wadah.append(baris);
    const target = document.querySelector("header") || document.querySelector("main") || document.body;
    if (target === document.body) document.body.prepend(wadah);
    else target.insertAdjacentElement("afterend", wadah);
    fetch(petaUrl).then(r => {
      if (!r.ok) throw new Error("Peta belum dapat dibaca");
      return r.json();
    }).then(peta => {
      const modul = (peta.repositori || []).find(x => x.nama === namaRepositori);
      if (modul) status.textContent = "Terdaftar · " + String(modul.kelompok || "modul_umum").replaceAll("_", " ");
      else status.textContent = "Repositori belum tercatat pada peta pusat";
    }).catch(() => {
      status.textContent = "Navigasi aktif · status peta belum tersedia";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pasang, { once: true });
  else pasang();
})();

(() => {
"use strict";
const konfigurasi = window.PB_KONFIGURASI;
const aturan = window.PB_ATURAN_ALAMAT;
const masukan = document.getElementById("alamat");
const hasil = document.getElementById("hasil");
function uraikan(teks) {
  if (aturan && typeof aturan.uraikan === "function") return aturan.uraikan(teks).tujuan;
  if (!konfigurasi) throw new Error("Konfigurasi Protokol PB belum dimuat.");
  let nilai = String(teks || "").trim();
  if (!nilai) throw new Error("Alamat PB belum diisi.");
  nilai = nilai.replace(/^web\\+pb:/i, "pb:");
  if (!/^pb:\\/\\//i.test(nilai)) nilai = "pb://" + nilai.replace(/^\\/+/, "");
  const alamat = new URL(nilai);
  if (alamat.hostname.toLowerCase() !== konfigurasi.domainUtama || alamat.protocol !== "pb:") throw new Error("Alamat tidak termasuk domain resmi PB.");
  if (alamat.username || alamat.password || alamat.port) throw new Error("Kredensial dan port khusus tidak diizinkan.");
  return konfigurasi.alamatDasar + alamat.pathname + alamat.search + alamat.hash;
}
function buka() {
  try {
    const tujuan = uraikan(masukan.value);
    hasil.textContent = "Alamat tujuan: " + tujuan;
    window.location.assign(tujuan);
  } catch (galat) {
    hasil.textContent = galat.message || "Alamat tidak dapat diproses.";
  }
}
document.getElementById("buka").addEventListener("click", buka);
masukan.addEventListener("keydown", peristiwa => { if (peristiwa.key === "Enter") buka(); });
document.getElementById("daftar").addEventListener("click", () => {
  try {
    if (!navigator.registerProtocolHandler) throw new Error("Peramban ini tidak mendukung pendaftaran penangan protokol web.");
    navigator.registerProtocolHandler("web+pb", new URL("./?pb=%s", location.href).href);
    hasil.textContent = "Permintaan pendaftaran web+pb dikirim. Ikuti konfirmasi peramban.";
  } catch (galat) { hasil.textContent = galat.message; }
});
const parameter = new URLSearchParams(location.search).get("pb");
if (parameter) {
  masukan.value = parameter;
  try { buka(); } catch (galat) { hasil.textContent = galat.message; }
}
if (window.PB_PEMERIKSAAN) {
  const status = window.PB_PEMERIKSAAN.periksa();
  document.documentElement.dataset.pbSiap = String(status.siap);
}
})();
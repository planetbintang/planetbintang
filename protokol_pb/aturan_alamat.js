/* Aturan parsing dan normalisasi alamat PB. */
(function (akar) {
  "use strict";
  const domain = "planetbintang.github.io";
  function uraikan(teks) {
    if (typeof teks !== "string" || teks.length > 2048) throw new Error("Alamat kosong atau terlalu panjang.");
    let nilai = teks.trim();
    if (!nilai) throw new Error("Alamat PB wajib diisi.");
    nilai = nilai.replace(/^web\+pb:/i, "pb:");
    if (/^https:\/\//i.test(nilai)) nilai = nilai.replace(/^https:\/\//i, "pb://");
    if (!/^pb:\/\//i.test(nilai)) nilai = "pb://" + nilai.replace(/^\/+/, "");
    const alamat = new URL(nilai);
    if (alamat.protocol !== "pb:") throw new Error("Skema alamat tidak dikenal.");
    if (alamat.hostname.toLowerCase() !== domain) throw new Error("Domain tujuan tidak terdaftar.");
    if (alamat.username || alamat.password || alamat.port) throw new Error("Kredensial dan port khusus ditolak.");
    if (alamat.pathname.split("/").some(bagian => bagian === "." || bagian === "..")) throw new Error("Jalur relatif ditolak.");
    if (alamat.pathname.includes("\\") || /[\u0000-\u001f]/.test(alamat.pathname)) throw new Error("Karakter jalur tidak sah.");
    return Object.freeze({
      domain,
      jalur: alamat.pathname.replace(/\/{2,}/g, "/"),
      kueri: alamat.search,
      fragmen: alamat.hash,
      tujuan: "https://" + domain + alamat.pathname.replace(/\/{2,}/g, "/") + alamat.search + alamat.hash
    });
  }
  akar.PB_ATURAN_ALAMAT = Object.freeze({ uraikan });
})(typeof window !== "undefined" ? window : globalThis);

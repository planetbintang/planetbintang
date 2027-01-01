/* Pemetaan jalur PB ke halaman HTTPS pada domain resmi. */
(function (akar) {
  "use strict";
  const rute = Object.freeze({
    "/": "/",
    "/galeri": "/galeri/",
    "/perpustakaan": "/perpustakaan/",
    "/ai": "/ai/",
    "/aireber": "/aireber/",
    "/rile": "/rile/",
    "/osmedia": "/osmedia/",
    "/vmdesktopreic": "/vmdesktopreic/",
    "/protokol_pb": "/protokol_pb/"
  });
  function cari(jalur) {
    const kunci = String(jalur || "/").replace(/\/$/, "") || "/";
    return rute[kunci] || (kunci.endsWith(".html") ? kunci : kunci + "/");
  }
  akar.PB_PEMETAAN_RUTE = Object.freeze({ daftar: rute, cari });
})(typeof window !== "undefined" ? window : globalThis);

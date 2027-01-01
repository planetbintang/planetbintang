/* Registri tujuan resmi yang dapat dipakai pengarah PB. */
(function (akar) {
  "use strict";
  const layanan = [
    { nama: "Beranda", jalur: "/", kategori: "utama", aktif: true },
    { nama: "Galeri", jalur: "/galeri/", kategori: "konten", aktif: true },
    { nama: "Perpustakaan", jalur: "/perpustakaan/", kategori: "konten", aktif: true },
    { nama: "AI", jalur: "/ai/", kategori: "layanan", aktif: true },
    { nama: "AIREBER", jalur: "/aireber/", kategori: "layanan", aktif: true },
    { nama: "RILE", jalur: "/rile/", kategori: "sistem", aktif: true },
    { nama: "OSMEDIA", jalur: "/osmedia/", kategori: "sistem", aktif: true },
    { nama: "VMDESKTOPREIC", jalur: "/vmdesktopreic/", kategori: "sistem", aktif: true },
    { nama: "Protokol PB", jalur: "/protokol_pb/", kategori: "sistem", aktif: true }
  ];
  akar.PB_LAYANAN = Object.freeze(layanan.map(item => Object.freeze(item)));
})(typeof window !== "undefined" ? window : globalThis);

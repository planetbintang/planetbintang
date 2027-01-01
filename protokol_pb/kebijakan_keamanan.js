/* Kebijakan keamanan dasar untuk semua komponen PB. */
(function (akar) {
  "use strict";
  akar.PB_KEBIJAKAN_KEAMANAN = Object.freeze({
    domainDiizinkan: ["planetbintang.github.io"],
    wajibHttps: true,
    tolakKredensial: true,
    tolakPort: true,
    tolakSkemaTidakDikenal: true,
    janganEksekusiParameter: true,
    janganSimpanRahasiaDiFrontend: true,
    tokenDiBackendSaja: true,
    validasiMasukan: true,
    catatKesalahanTanpaRahasia: true,
    kebijakanKonten: {
      defaultSrc: ["'self'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      frameAncestors: ["'self'"]
    }
  });
})(typeof window !== "undefined" ? window : globalThis);

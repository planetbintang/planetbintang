/* Penghubung kompatibilitas mesin titik dan Protokol PB. */
(function (global) {
  'use strict';
  if (!global.PBTitik) return;

  const PB = global.PB;
  const titik = global.PBTitik;

  function kirimPeristiwa(nama, data) {
    if (PB && typeof PB.kirim === 'function') {
      try { PB.kirim(nama, data); } catch (kesalahan) {
        if (global.console) console.warn('[PB TITIK] Peristiwa tidak terkirim:', kesalahan);
      }
    }
    if (global.document) {
      global.document.dispatchEvent(new CustomEvent(nama, { detail: data }));
    }
  }

  const pemeriksaan = titik.periksa();
  if (PB && typeof PB.daftarkanLayanan === 'function') {
    try {
      PB.daftarkanLayanan({
        nama: 'SISTEM_TITIK',
        versi: titik.versi,
        status: pemeriksaan.status,
        catatan: 'Mesin penerjemah alamat dan aritmetika biner.'
      });
    } catch (kesalahan) {
      if (global.console) console.warn('[PB TITIK] Registrasi layanan dilewati:', kesalahan);
    }
  }

  const penghubung = Object.freeze({
    versi: titik.versi,
    alamat: titik.uraikanAlamat,
    biner: titik.biner,
    periksa: titik.periksa,
    status: function () { return titik.periksa(); }
  });

  if (PB && typeof PB === 'object' && !PB.sistemTitik) {
    try {
      Object.defineProperty(PB, 'sistemTitik', {
        value: penghubung,
        configurable: true,
        enumerable: true,
        writable: false
      });
    } catch (kesalahan) {
      /* Objek PB lama dapat dibekukan; API mandiri PBTitik tetap tersedia. */
    }
  }

  kirimPeristiwa('pb:sistem_titik:siap', pemeriksaan);
})(window);

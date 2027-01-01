/* PEMUAT UNIVERSAL PLANETBINTANG — mempertahankan seluruh kode halaman lama. */
(function (global) {
  "use strict";
  if (global.__PB_ROOT_LOADER_ACTIVE__) return;
  global.__PB_ROOT_LOADER_ACTIVE__ = true;

  var tagPemuat = global.document.currentScript || global.document.querySelector('script[data-pb-root-bus-loader="aktif"]');
  var alamatPemuat = tagPemuat && tagPemuat.src
    ? tagPemuat.src
    : new URL("root_bus_aeea/pemuat_root.js", global.location.href).href;
  var akar = new URL("../", alamatPemuat).href;
  var halaman = new URL(global.location.href);

  function normalisasi(jalurMasuk, dasar) {
    var masukan = String(jalurMasuk == null ? "" : jalurMasuk).trim();
    if (!masukan) throw new TypeError("Jalur sistem tidak boleh kosong.");
    var hasil;
    if (masukan.indexOf("./") === 0 || masukan.indexOf("../") === 0) {
      hasil = new URL(masukan, dasar || halaman);
    } else if (masukan.charAt(0) === "/") {
      hasil = new URL(masukan.slice(1), akar);
    } else {
      hasil = new URL(masukan, akar);
    }
    if (hasil.origin !== global.location.origin || !hasil.href.startsWith(akar)) {
      throw new Error("Jalur ditolak karena keluar dari akar PlanetBintang.");
    }
    return hasil.href;
  }

  global.PlanetBintangAkarProyek = akar;
  global.PlanetBintangAlamat = normalisasi;

  function mulai() {
    var alamat = normalisasi("root_bus_aeea/pelaksana_universal.js");
    return global.fetch(alamat, { credentials: "same-origin", cache: "no-cache" })
      .then(function (jawaban) {
        if (!jawaban.ok) throw new Error("Pelaksana universal tidak tersedia: HTTP " + jawaban.status);
        return jawaban.text();
      })
      .then(function (sumber) {
        var url = global.URL.createObjectURL(new global.Blob([sumber], { type: "text/javascript" }));
        return new Promise(function (selesai, gagal) {
          var skrip = global.document.createElement("script");
          skrip.src = url;
          skrip.async = false;
          skrip.onload = function () { global.URL.revokeObjectURL(url); skrip.remove(); selesai(); };
          skrip.onerror = function () { global.URL.revokeObjectURL(url); skrip.remove(); gagal(new Error("Pelaksana universal gagal dimuat.")); };
          global.document.head.appendChild(skrip);
        });
      })
      .then(function () {
        if (!global.PlanetBintangRuntime) throw new Error("Runtime universal tidak mendaftarkan layanan.");
        return global.PlanetBintangRuntime.mulai({ akar: akar, halaman: halaman.href });
      })
      .then(function (hasil) {
        if (global.PBSystemCentral) return hasil;
        return new Promise(function (selesai) {
          var pengarah = global.document.createElement("script");
          pengarah.src = new URL("√/pengarah_pusat.js", akar).href;
          pengarah.async = false;
          pengarah.onload = function () { selesai(hasil); };
          pengarah.onerror = function () {
            global.document.documentElement.setAttribute("data-pb-central-router", "gagal");
            selesai(hasil);
          };
          global.document.head.appendChild(pengarah);
        });
      })
      .then(function (hasil) {
        return new Promise(function (selesai) {
          if (global.PBIntegrasiLapisan) { selesai(hasil); return; }
          var integrasi = global.document.createElement("script");
          integrasi.src = new URL("√/integrasi_seluruh_lapisan.js", akar).href;
          integrasi.async = false;
          integrasi.onload = function () { selesai(hasil); };
          integrasi.onerror = function () {
            global.document.documentElement.setAttribute("data-pb-lapisan", "gagal_memuat");
            selesai(hasil);
          };
          global.document.head.appendChild(integrasi);
        });
      })
      .then(function (hasil) {
        global.document.documentElement.setAttribute("data-pb-root-bus", "aktif");
        global.document.documentElement.setAttribute("data-pb-runtime", "siap");
        global.document.dispatchEvent(new global.CustomEvent("planetbintang:root-bus-siap", { detail: hasil }));
        return hasil;
      })
      .catch(function (galat) {
        global.__PB_ROOT_LOADER_ACTIVE__ = false;
        global.document.documentElement.setAttribute("data-pb-root-bus", "gagal");
        global.document.dispatchEvent(new global.CustomEvent("planetbintang:root-bus-gagal", { detail: { pesan: galat.message } }));
        if (global.console && console.error) console.error("[PLANETBINTANG ROOT BUS]", galat);
        throw galat;
      });
  }

  global.PlanetBintangMulai = mulai;
  mulai().catch(function () {});
})(window);

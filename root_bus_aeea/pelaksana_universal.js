/* PELAKSANA UNIVERSAL ROOT BUS — runtime ekstensi internal PlanetBintang. */
(function (global) {
  "use strict";
  if (global.PlanetBintangRuntime) return;

  var JENIS = ["aeea","ae","ea","ieje","nz","reic","reicss","reicjs","reicdb","reicg"];
  var layanan = new Map();
  var aktivitas = [];
  var status = "menunggu";
  var kanal = null;
  var konfigurasi = { batasByte: 1048576, batasWaktu: 15000, izinkanSkrip: false };

  function catat(jenis, rincian) {
    var entri = { waktu: new Date().toISOString(), jenis: jenis, rincian: rincian || {} };
    aktivitas.push(entri);
    if (aktivitas.length > 500) aktivitas.shift();
    if (kanal) kanal.postMessage({ sumber: "planetbintang.root.bus", jenis: jenis, rincian: rincian || {}, waktu: entri.waktu });
    global.dispatchEvent(new CustomEvent("planetbintang:bus", { detail: entri }));
    return entri;
  }

  function alamat(jalur, konteks) {
    var masukan = String(jalur || "").trim();
    if (!masukan) throw new TypeError("Jalur kosong.");
    var dasar = konteks && konteks.dasar ? new URL(konteks.dasar) : new URL(global.location.href);
    var tujuan;
    if (masukan.indexOf("./") === 0 || masukan.indexOf("../") === 0) tujuan = new URL(masukan, dasar);
    else if (masukan.charAt(0) === "/") tujuan = new URL(masukan.slice(1), global.PlanetBintangAkarProyek);
    else tujuan = new URL(masukan, global.PlanetBintangAkarProyek);
    if (tujuan.origin !== global.location.origin || !tujuan.href.startsWith(global.PlanetBintangAkarProyek)) {
      throw new Error("Akses jalur di luar akar proyek ditolak.");
    }
    return tujuan.href;
  }

  function jenisBerkas(jalur) {
    var cocok = String(jalur).toLowerCase().match(/\.([a-z0-9]+)(?:[?#].*)?$/);
    if (!cocok || JENIS.indexOf(cocok[1]) < 0) throw new Error("Ekstensi internal tidak didukung: " + jalur);
    return cocok[1];
  }

  function ukur(teks) {
    return new TextEncoder().encode(teks).length;
  }

  function bacaTerstruktur(teks) {
    var isi = teks.trim();
    if (!isi) return {};
    try { return JSON.parse(isi); } catch (_) {}
    var hasil = {};
    isi.split(/\r?\n/).forEach(function (baris) {
      var cocok = baris.match(/^\s*([A-Za-z0-9_.-]+)\s*=\s*(.*?)\s*$/);
      if (cocok) {
        if (Object.prototype.hasOwnProperty.call(hasil, cocok[1])) {
          if (!Array.isArray(hasil[cocok[1]])) hasil[cocok[1]] = [hasil[cocok[1]]];
          hasil[cocok[1]].push(cocok[2]);
        } else hasil[cocok[1]] = cocok[2];
      }
    });
    return Object.keys(hasil).length ? hasil : { isi: teks };
  }

  function daftarkan(nama, pelaksana, metadata) {
    if (layanan.has(nama)) throw new Error("Layanan sudah terdaftar: " + nama);
    layanan.set(nama, { pelaksana: pelaksana, metadata: metadata || {}, status: "siap" });
    catat("layanan:terdaftar", { nama: nama });
    return function () { layanan.delete(nama); catat("layanan:dilepas", { nama: nama }); };
  }

  async function ambil(jalur, opsi) {
    opsi = opsi || {};
    var tipe = jenisBerkas(jalur);
    var url = alamat(jalur, { dasar: opsi.dasar });
    var jawaban = await global.fetch(url, { credentials: "same-origin", cache: opsi.cache || "no-cache", signal: opsi.signal });
    if (!jawaban.ok) throw new Error("Gagal mengambil " + jalur + ": HTTP " + jawaban.status);
    var teks = await jawaban.text();
    if (ukur(teks) > konfigurasi.batasByte) throw new Error("Berkas melewati batas ukuran runtime.");
    var hasil;
    if (tipe === "reicss") {
      var gaya = global.document.createElement("style");
      gaya.setAttribute("data-pb-sumber", url);
      gaya.textContent = teks;
      global.document.head.appendChild(gaya);
      hasil = { jenis: tipe, url: url, elemen: gaya, isi: teks };
    } else if (tipe === "reicjs") {
      if (!opsi.izinkanSkrip && !konfigurasi.izinkanSkrip) {
        hasil = { jenis: tipe, url: url, isi: teks, status: "ditahan", alasan: "Eksekusi skrip memerlukan izin eksplisit." };
      } else {
        var blob = global.URL.createObjectURL(new Blob([teks], { type: "text/javascript" }));
        try {
          hasil = await import(blob);
        } finally {
          global.URL.revokeObjectURL(blob);
        }
      }
    } else if (tipe === "reicdb") {
      hasil = JSON.parse(teks);
    } else if (tipe === "aeea" || tipe === "ae" || tipe === "ea" || tipe === "ieje" || tipe === "nz" || tipe === "reic" || tipe === "reicg") {
      hasil = bacaTerstruktur(teks);
      if (tipe === "aeea" && hasil.izinEksekusi === true && opsi.izinkanSkrip === true) {
        catat("manifest:aeea:diotorisasi", { url: url });
      }
    }
    catat("berkas:diproses", { url: url, ekstensi: tipe, mode: opsi.izinkanSkrip ? "berizin" : "baca" });
    return { jenis: tipe, url: url, isi: hasil, mentah: teks };
  }

  async function jalankan(manifest, konteks) {
    if (!manifest || typeof manifest !== "object") throw new TypeError("Manifest AEEA harus berupa objek.");
    var daftar = Array.isArray(manifest.berkas) ? manifest.berkas : [];
    var hasil = [];
    for (var i = 0; i < daftar.length; i++) {
      var entri = daftar[i];
      if (!entri || !entri.jalur) throw new Error("Entri manifest tidak sah pada urutan " + i);
      hasil.push(await ambil(entri.jalur, {
        dasar: konteks && konteks.dasar,
        izinkanSkrip: entri.izinEksekusi === true && konteks && konteks.izinEksekusi === true
      }));
    }
    return hasil;
  }

  function mulai(konteks) {
    if (status === "siap") return Promise.resolve(ringkasan());
    status = "memulai";
    try {
      if (typeof BroadcastChannel === "function") {
        kanal = new BroadcastChannel("planetbintang-root-bus");
        kanal.onmessage = function (peristiwa) {
          var data = peristiwa.data || {};
          if (data.sumber !== "planetbintang.root.bus") catat("pesan:lintas_halaman", { jenis: data.jenis || "umum" });
        };
      }
      global.PlanetBintangAlamat = function (jalur, dasar) { return alamat(jalur, { dasar: dasar }); };
      daftarkan("bus.sistem", { daftar: daftarkan, ambil: ambil });
      daftarkan("bus.protokol", { kirim: function (jenis, muatan) { return catat("protokol:" + jenis, muatan); } });
      daftarkan("bus.runtime", { ambil: ambil, jalankan: jalankan });
      JENIS.forEach(function (nama) {
        if (!layanan.has("ekstensi." + nama)) daftarkan("ekstensi." + nama, { ekstensi: nama, proses: ambil });
      });
      status = "siap";
      catat("runtime:siap", { akar: konteks.akar, halaman: konteks.halaman, ekstensi: JENIS.slice() });
      global.PlanetBintangRootBus = {
        register: daftarkan,
        getService: function (nama) { var data = layanan.get(nama); return data && data.pelaksana; },
        emit: catat,
        setState: function (nilai) { status = nilai; },
        report: catat,
        resolve: alamat,
        load: ambil,
        run: jalankan,
        summary: ringkasan
      };
      return Promise.resolve(ringkasan());
    } catch (galat) {
      status = "gagal";
      catat("runtime:gagal", { pesan: galat.message });
      return Promise.reject(galat);
    }
  }

  function ringkasan() {
    return { identitas: "planetbintang.root.bus.aeea", versi: "3.0.0", status: status,
      akar: global.PlanetBintangAkarProyek, jumlahLayanan: layanan.size,
      ekstensi: JENIS.slice(), aktivitas: aktivitas.length };
  }

  global.PlanetBintangRuntime = {
    versi: "3.0.0", mulai: mulai, ambil: ambil, jalankan: jalankan,
    daftarkan: daftarkan, alamat: alamat, ringkasan: ringkasan,
    aktivitas: function () { return aktivitas.slice(); },
    atur: function (opsi) { konfigurasi = Object.assign({}, konfigurasi, opsi || {}); return ringkasan(); },
    hentikan: function () { if (kanal) kanal.close(); kanal = null; status = "berhenti"; catat("runtime:berhenti"); }
  };
})(window);

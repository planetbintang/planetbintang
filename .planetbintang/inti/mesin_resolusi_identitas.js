/* MESIN RESOLUSI IDENTITAS PLANETBINTANG
 * Menggabungkan alias repositori, alamat web, protokol PB, dan operasi dasar.
 * Tidak mengganti mesin akar, Protokol PB, atau kode lama.
 */
(function (global) {
  "use strict";

  const PB = global.PB || (global.PB = {});
  const VERSI = "1.0.0";
  const AKAR = Object.freeze({
    web: "https://planetbintang.github.io/",
    domain: "https://planetbintang.com/",
    repositori: "https://github.com/planetbintang/planetbintang.github.io",
    pemilik: "https://github.com/planetbintang"
  });
  const ALIAS = Object.freeze({
    ".": "web",
    ":": "web",
    "planetbintang": "web",
    "planetbintang/": "web",
    "planetbintang/planetbintang.github.io": "web",
    "planetbintang.github.io": "web",
    "planetbintang.com": "domain",
    "com.planetbintang": "domain",
    "pb://": "web",
    "pb:": "web",
    "pb://planetbintang": "web",
    "pb://planetbintang/": "web",
    "pb://planetbintang/planetbintang.github.io": "web",
    "pb://planetbintang.github.io": "web",
    "pb://planetbintang.com": "domain",
    "pb://com.planetbintang": "domain",
    "https://planetbintang.github.io": "web",
    "https://planetbintang.github.io/": "web",
    "https://planetbintang.com": "domain",
    "https://planetbintang.com/": "domain",
    "https://planetbintang.com/.com": "domain",
    "https://planetbintang.com/planetbintang.github.io": "domain",
    "https://github.com/planetbintang": "pemilik",
    "https://github.com/planetbintang/planetbintang.github.io": "repositori"
  });

  function teks(nilai, nama) {
    if (typeof nilai !== "string" || !nilai.trim()) {
      throw new TypeError((nama || "Nilai") + " wajib berupa teks.");
    }
    return nilai.trim();
  }

  function normalisasiJalur(jalur) {
    const bagian = String(jalur || "").replace(/\\/g, "/").split("/");
    const hasil = [];
    for (const mentah of bagian) {
      if (!mentah || mentah === "." || mentah === ":") continue;
      let segmen;
      try { segmen = decodeURIComponent(mentah); }
      catch (_) { throw new TypeError("Pengodean jalur tidak sah."); }
      if (segmen === ".." || segmen.includes("/") || segmen.includes("\\") || segmen.includes("\0")) {
        throw new RangeError("Jalur ditolak karena mencoba keluar dari akar.");
      }
      hasil.push(encodeURIComponent(segmen));
    }
    return hasil.join("/");
  }

  function identifikasi(teksMasuk) {
    const asal = teks(teksMasuk, "Alamat");
    const kunci = asal.replace(/\\/g, "/").replace(/\/+$/, "").toLowerCase() || "/";
    if (Object.prototype.hasOwnProperty.call(ALIAS, kunci)) {
      const nama = ALIAS[kunci];
      return Object.freeze({
        sah: true, versi: VERSI, alias: asal, nama,
        tujuan: AKAR[nama], jalur: "", akar: true,
        repositori: "planetbintang/planetbintang.github.io",
        cabang: "io"
      });
    }

    let skema, host, jalur;
    if (/^pb:\/\//i.test(asal)) {
      const cocok = asal.match(/^pb:\/\/([^/?#:]+)(?::([^/?#]+))?(?:\/([^?#]*))?(?:[?#].*)?$/i);
      if (!cocok) throw new TypeError("Format alamat PB tidak sah.");
      host = cocok[1].toLowerCase();
      jalur = [cocok[2], cocok[3]].filter(Boolean).join("/");
      skema = "pb";
      if (!["planetbintang", "planetbintang.github.io", "planetbintang.com", "com.planetbintang"].includes(host)) {
        throw new TypeError("Identitas host PB tidak terdaftar.");
      }
    } else {
      let url;
      try { url = new URL(asal); }
      catch (_) { throw new TypeError("Alamat tidak dikenali sebagai alias PB atau URL."); }
      if (!["https:", "http:"].includes(url.protocol)) throw new TypeError("Skema URL tidak diizinkan.");
      host = url.hostname.toLowerCase();
      jalur = url.pathname.replace(/^\/+/, "");
      skema = url.protocol.slice(0, -1);
    }

    let nama;
    if (host === "planetbintang.com" || host === "com.planetbintang") nama = "domain";
    else if (host === "github.com" && jalur === "planetbintang") nama = "pemilik";
    else if (host === "github.com" && jalur === "planetbintang/planetbintang.github.io") nama = "repositori";
    else if (host === "planetbintang" || host === "planetbintang.github.io") nama = "web";
    else throw new TypeError("Host tidak termasuk ruang nama PlanetBintang.");

    let bersih = normalisasiJalur(jalur);
    const awalan = bersih.toLowerCase();
    if (nama === "web" && awalan === "planetbintang.github.io") bersih = "";
    if (nama === "domain" && (awalan === ".com" || awalan === "planetbintang.github.io")) bersih = "";
    const tujuan = AKAR[nama];
    return Object.freeze({
      sah: true, versi: VERSI, alias: asal, nama, skema, host,
      tujuan, jalur: bersih, akar: bersih === "",
      alamatPenuh: tujuan + bersih,
      repositori: "planetbintang/planetbintang.github.io",
      cabang: "io"
    });
  }

  function keBiner(nilai, lebar) {
    if (!Number.isSafeInteger(nilai) || nilai < 0) throw new RangeError("Nilai harus bilangan bulat aman nonnegatif.");
    const hasil = nilai.toString(2);
    if (lebar === undefined) return hasil;
    if (!Number.isInteger(lebar) || lebar < hasil.length || lebar > 4096) throw new RangeError("Lebar biner tidak sesuai.");
    return hasil.padStart(lebar, "0");
  }

  function dariBiner(nilai) {
    nilai = teks(nilai, "Bilangan biner");
    if (!/^[01]+$/.test(nilai)) throw new TypeError("Biner hanya boleh memuat digit 0 dan 1.");
    const hasil = BigInt("0b" + nilai);
    return hasil <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(hasil) : hasil;
  }

  function tambahBiner(kiri, kanan) {
    if (!/^[01]+$/.test(kiri) || !/^[01]+$/.test(kanan)) throw new TypeError("Operand harus berupa biner.");
    const lebar = Math.max(kiri.length, kanan.length);
    kiri = kiri.padStart(lebar, "0");
    kanan = kanan.padStart(lebar, "0");
    let simpan = 0, hasil = "";
    for (let i = lebar - 1; i >= 0; i--) {
      const jumlah = Number(kiri[i]) + Number(kanan[i]) + simpan;
      hasil = String(jumlah % 2) + hasil;
      simpan = jumlah >= 2 ? 1 : 0;
    }
    if (simpan) hasil = "1" + hasil;
    return Object.freeze({ hasil, limpahan: simpan === 1, lebar });
  }

  function aritmetika(operasi, a, b) {
    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) throw new TypeError("Operand wajib bilangan bulat aman.");
    let hasil;
    switch (operasi) {
      case "tambah": hasil = a + b; break;
      case "kurang": hasil = a - b; break;
      case "kali": hasil = a * b; break;
      case "bagi":
        if (b === 0) throw new RangeError("Pembagian dengan nol ditolak.");
        hasil = a / b; break;
      case "sisa":
        if (b === 0) throw new RangeError("Pembagian dengan nol ditolak.");
        hasil = a % b; break;
      default: throw new TypeError("Operasi tidak dikenal.");
    }
    if (!Number.isSafeInteger(hasil)) throw new RangeError("Hasil di luar rentang bilangan bulat aman.");
    return hasil;
  }

  function periksa() {
    const hasil = {
      versi: VERSI,
      status: "LULUS",
      pemeriksaan: {
        alias_titik: identifikasi(".").tujuan === AKAR.web,
        alias_titik_dua: identifikasi(":").tujuan === AKAR.web,
        protokol_web: identifikasi("pb://planetbintang.github.io").tujuan === AKAR.web,
        protokol_domain: identifikasi("pb://planetbintang.com").tujuan === AKAR.domain,
        repositori: identifikasi("https://github.com/planetbintang/planetbintang.github.io").nama === "repositori",
        biner: dariBiner(keBiner(42)) === 42,
        tambah_biner: tambahBiner("1010", "0011").hasil === "1101",
        aritmetika: aritmetika("kali", 7, 6) === 42,
        alfabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".length === 52,
        angka: "0123456789".length === 10
      }
    };
    hasil.status = Object.values(hasil.pemeriksaan).every(Boolean) ? "LULUS" : "GAGAL";
    return Object.freeze(hasil);
  }

  const mesin = Object.freeze({
    versi: VERSI,
    identitas: Object.freeze({ nama: "PLANETBINTANG", repositori: "planetbintang/planetbintang.github.io", cabang: "io", alfabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", angka: "0123456789" }),
    akar: AKAR,
    alias: ALIAS,
    alamat: Object.freeze({ uraikan: identifikasi, normalisasiJalur }),
    biner: Object.freeze({ keBiner, dariBiner, tambah: tambahBiner }),
    aritmetika,
    periksa
  });

  PB.resolusi = mesin;
  global.PBResolusi = mesin;
  global.dispatchEvent && typeof global.CustomEvent === "function" &&
    global.dispatchEvent(new CustomEvent("pb:resolusi:siap", { detail: periksa() }));
})(typeof globalThis !== "undefined" ? globalThis : window);

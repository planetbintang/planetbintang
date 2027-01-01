/* PLANETBINTANG ROOT SYSTEM — inti algoritma biner, aritmetika, alamat, dan integritas. */
(function (akar) {
  "use strict";

  const PB = akar.PB || (akar.PB = {});
  const VERSI = "1.1.0";
  const IDENTITAS = Object.freeze({
    nama: "PLANETBINTANG",
    repositori: "planetbintang/pb.planetbintang",
    cabang: "io",
    alamat: Object.freeze([
      ".", ":", "pb://", "pb://planetbintang",
      "pb://planetbintang.github.io", "pb://planetbintang.com",
      "pb://com.planetbintang", "https://planetbintang.github.io/",
      "https://planetbintang.com/"
    ]),
    alfabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    angka: "0123456789"
  });

  function pastikan(teks, nama) {
    if (typeof teks !== "string" || teks.length === 0) {
      throw new TypeError((nama || "Nilai") + " wajib berupa teks yang tidak kosong.");
    }
    return teks;
  }

  function bilanganAman(nilai, nama) {
    if (!Number.isSafeInteger(nilai)) {
      throw new RangeError((nama || "Bilangan") + " harus berupa bilangan bulat aman.");
    }
    return nilai;
  }

  function keBiner(nilai, lebar) {
    bilanganAman(nilai, "Nilai");
    if (nilai < 0) throw new RangeError("Konversi biner langsung menerima bilangan nol atau positif.");
    const hasil = nilai.toString(2);
    if (lebar === undefined) return hasil;
    bilanganAman(lebar, "Lebar");
    if (lebar < 1 || lebar > 4096 || hasil.length > lebar) {
      throw new RangeError("Lebar biner tidak sesuai dengan nilai.");
    }
    return hasil.padStart(lebar, "0");
  }

  function dariBiner(teks) {
    pastikan(teks, "Biner");
    if (!/^[01]+$/.test(teks)) throw new TypeError("Data biner hanya boleh berisi 0 dan 1.");
    const hasil = BigInt("0b" + teks);
    if (hasil > BigInt(Number.MAX_SAFE_INTEGER)) return hasil;
    return Number(hasil);
  }

  function validasiBiner(teks, lebar) {
    if (typeof teks !== "string" || !/^[01]+$/.test(teks)) return false;
    return lebar === undefined || teks.length === lebar;
  }

  function operasiBit(kiri, kanan, operasi) {
    bilanganAman(kiri, "Operand kiri");
    bilanganAman(kanan, "Operand kanan");
    if (kiri < 0 || kanan < 0) throw new RangeError("Operasi bit memerlukan operand positif.");
    if (!["DAN", "ATAU", "XOR"].includes(operasi)) throw new TypeError("Operasi bit tidak dikenal.");
    const a = BigInt(kiri), b = BigInt(kanan);
    const hasil = operasi === "DAN" ? a & b : operasi === "ATAU" ? a | b : a ^ b;
    return hasil <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(hasil) : hasil;
  }

  function tambahBiner(a, b) {
    if (!validasiBiner(a) || !validasiBiner(b)) throw new TypeError("Operand penjumlahan harus berupa biner.");
    const lebar = Math.max(a.length, b.length);
    let x = a.padStart(lebar, "0"), y = b.padStart(lebar, "0");
    let simpan = 0, hasil = "";
    for (let i = lebar - 1; i >= 0; i--) {
      const jumlah = Number(x[i]) + Number(y[i]) + simpan;
      hasil = String(jumlah & 1) + hasil;
      simpan = jumlah >> 1;
    }
    if (simpan) hasil = "1" + hasil;
    return Object.freeze({ hasil, limpahan: simpan === 1, lebar });
  }

  function hitungAritmetika(operasi, a, b) {
    bilanganAman(a, "Operand pertama");
    bilanganAman(b, "Operand kedua");
    let hasil;
    switch (operasi) {
      case "tambah": hasil = a + b; break;
      case "kurang": hasil = a - b; break;
      case "kali": hasil = a * b; break;
      case "bagi":
        if (b === 0) throw new RangeError("Pembagian dengan nol tidak diperbolehkan.");
        hasil = a / b;
        break;
      case "sisa":
        if (b === 0) throw new RangeError("Operasi sisa dengan nol tidak diperbolehkan.");
        hasil = a % b;
        break;
      case "pangkat": hasil = a ** b; break;
      default: throw new TypeError("Operasi aritmetika tidak dikenal.");
    }
    if (!Number.isFinite(hasil) || !Number.isSafeInteger(hasil)) {
      throw new RangeError("Hasil berada di luar rentang bilangan bulat aman.");
    }
    return hasil;
  }

  function fpb(a, b) {
    bilanganAman(a, "Bilangan pertama");
    bilanganAman(b, "Bilangan kedua");
    a = Math.abs(a); b = Math.abs(b);
    while (b !== 0) { const sisa = a % b; a = b; b = sisa; }
    return a;
  }

  function kpk(a, b) {
    if (a === 0 || b === 0) return 0;
    const hasil = Math.abs((a / fpb(a, b)) * b);
    return bilanganAman(hasil, "Hasil KPK");
  }

  function uraiAlamat(masukan) {
    const teks = pastikan(masukan, "Alamat").trim();
    if (teks === "." || teks === ":" || teks.toLowerCase() === "planetbintang") {
      return Object.freeze({ sah: true, akar: true, skema: "pb", host: "planetbintang.github.io", jalur: "", tujuan: "https://planetbintang.github.io/" });
    }
    let host = "", jalur = "", tujuan = "";
    const pola = /^pb:\/\/([^/:]+)(?::([^/]+))?(?:\/(.*))?$/i;
    const cocok = teks.match(pola);
    if (cocok) {
      host = cocok[1].toLowerCase();
      jalur = ((cocok[2] ? cocok[2] + "/" : "") + (cocok[3] || ""));
    } else {
      let url;
      try { url = new URL(teks); } catch (_) {
        throw new TypeError("Alamat tidak dikenali. Gunakan pb:// atau alamat HTTPS yang sah.");
      }
      if (url.protocol !== "https:" && url.protocol !== "http:") throw new TypeError("Skema alamat tidak diizinkan.");
      host = url.hostname.toLowerCase();
      jalur = url.pathname.replace(/^\/+/, "");
    }
    const tujuanAkar = {
      "planetbintang": "https://planetbintang.github.io/",
      "planetbintang.github.io": "https://planetbintang.github.io/",
      "planetbintang.com": "https://planetbintang.com/",
      "com.planetbintang": "https://planetbintang.com/"
    };
    if (teks.startsWith("pb://") && !Object.prototype.hasOwnProperty.call(tujuanAkar, host)) {
      throw new TypeError("Identitas akar PB tidak terdaftar.");
    }
    tujuan = tujuanAkar[host] || ("https://" + host + "/");
    const bagian = jalur.split("/").filter(Boolean).filter(x => x !== "." && x !== ":");
    if (bagian.some(x => x === ".." || x.includes("\0"))) throw new RangeError("Jalur tidak boleh keluar dari direktori akar.");
    jalur = bagian.map(x => encodeURIComponent(decodeURIComponent(x))).join("/");
    return Object.freeze({ sah: true, akar: jalur === "", skema: teks.startsWith("pb://") ? "pb" : "https", host, jalur, tujuan, alamatPenuh: tujuan + jalur });
  }

  async function sidikJari(teks) {
    pastikan(teks, "Isi");
    if (!akar.crypto || !akar.crypto.subtle || typeof TextEncoder === "undefined") {
      throw new Error("Peramban tidak menyediakan Web Crypto pada konteks ini.");
    }
    const data = new TextEncoder().encode(teks);
    const ringkasan = await akar.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(ringkasan), b => b.toString(16).padStart(2, "0")).join("");
  }

  function periksaKonfigurasi() {
    const hasil = {
      identitas: IDENTITAS.nama,
      versi: VERSI,
      repositori: IDENTITAS.repositori,
      cabang: IDENTITAS.cabang,
      status: "SIAP",
      pemeriksaan: {
        biner: validasiBiner("010101"),
        aritmetika: hitungAritmetika("tambah", 19, 23) === 42,
        alamat: uraiAlamat("pb://planetbintang.github.io").tujuan === "https://planetbintang.github.io/",
        alfabet: IDENTITAS.alfabet.length === 52,
        angka: IDENTITAS.angka.length === 10
      }
    };
    hasil.status = Object.values(hasil.pemeriksaan).every(Boolean) ? "LULUS" : "GAGAL";
    return Object.freeze(hasil);
  }

  const mesin = Object.freeze({
    versi: VERSI,
    identitas: IDENTITAS,
    biner: Object.freeze({ keBiner, dariBiner, validasi: validasiBiner, operasiBit, tambah: tambahBiner }),
    aritmetika: Object.freeze({ hitung: hitungAritmetika, fpb, kpk }),
    alamat: Object.freeze({ urai: uraiAlamat }),
    integritas: Object.freeze({ sha256: sidikJari }),
    periksa: periksaKonfigurasi
  });

  PB.akar = mesin;
  PB.daftarkanLayanan && PB.daftarkanLayanan({ nama: "ROOT_SYSTEM", versi: VERSI, status: "SIAP", catatan: "Mesin biner, aritmetika, alamat, dan integritas tersedia." });
  akar.dispatchEvent && typeof akar.CustomEvent === "function" && akar.dispatchEvent(new CustomEvent("pb:akar:siap", { detail: periksaKonfigurasi() }));
})(typeof globalThis !== "undefined" ? globalThis : window);

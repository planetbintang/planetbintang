/* Pengujian integrasi PlanetBintang.
 * Berjalan setelah mesin akar, registri, dan mesin integrasi dimuat.
 */
(function (global) {
  "use strict";

  function jalankan() {
    const mesin = global.PBIntegrasi;
    const hasil = [];
    if (!mesin) throw new Error("Mesin integrasi belum dimuat.");

    function uji(nama, fungsi) {
      try {
        fungsi();
        hasil.push({ nama, status: "LULUS" });
      } catch (galat) {
        hasil.push({ nama, status: "GAGAL", pesan: String(galat.message || galat) });
      }
    }

    function sama(aktual, harapan) {
      if (!Object.is(aktual, harapan)) {
        throw new Error("Nilai aktual " + String(aktual) + ", harapan " + String(harapan));
      }
    }

    function tolak(fungsi) {
      let ditolak = false;
      try { fungsi(); } catch (_) { ditolak = true; }
      if (!ditolak) throw new Error("Masukan tidak sah justru diterima.");
    }

    uji("identitas mesin", () => sama(mesin.nama, "MESIN_INTEGRASI_PLANETBINTANG"));
    uji("versi mesin", () => sama(mesin.versi, "1.0.0"));
    uji("alamat titik", () => sama(mesin.alamat.uraikan(".").tujuan, "https://planetbintang.github.io/"));
    uji("alamat titik dua", () => sama(mesin.alamat.uraikan(":").akar, true));
    uji("alamat PB utama", () => sama(mesin.alamat.uraikan("pb://planetbintang").host, "planetbintang"));
    uji("alamat PB Pages", () => sama(mesin.alamat.uraikan("pb://planetbintang.github.io").tujuan, "https://planetbintang.github.io/"));
    uji("alamat PB domain", () => sama(mesin.alamat.uraikan("pb://planetbintang.com").tujuan, "https://planetbintang.com/"));
    uji("alamat PB alias", () => sama(mesin.alamat.uraikan("pb://com.planetbintang").tujuan, "https://planetbintang.com/"));
    uji("alias jalur Pages menjadi akar", () => sama(mesin.alamat.uraikan("pb://planetbintang/planetbintang.github.io").akar, true));
    uji("alias jalur domain menjadi akar", () => sama(mesin.alamat.uraikan("pb://planetbintang/planetbintang.com").tujuan, "https://planetbintang.com/"));
    uji("alias akhiran com menjadi akar", () => sama(mesin.alamat.uraikan("pb://planetbintang.com/.com").akar, true));
    uji("alias HTTPS domain menjadi akar", () => sama(mesin.alamat.uraikan("https://planetbintang.com/.com").akar, true));
    uji("alias HTTPS Pages pada domain menjadi akar", () => sama(mesin.alamat.uraikan("https://planetbintang.com/planetbintang.github.io").akar, true));
    uji("alias HTTPS planetbintang pada Pages menjadi akar", () => sama(mesin.alamat.uraikan("https://planetbintang.github.io/planetbintang").akar, true));
    uji("tolak akar asing", () => tolak(() => mesin.alamat.uraikan("pb://domain-asing.invalid")));
    uji("normalisasi jalur", () => sama(mesin.jalur.normalisasi("folder/./berkas"), "folder/berkas"));
    uji("tolak jalur keluar", () => tolak(() => mesin.jalur.normalisasi("../../rahasia")));
    uji("konversi biner", () => sama(mesin.biner.keBiner(42), "101010"));
    uji("konversi biner lebar", () => sama(mesin.biner.keBiner(5, 8), "00000101"));
    uji("konversi balik biner", () => sama(mesin.biner.dariBiner("101010"), 42));
    uji("tolak digit biner", () => tolak(() => mesin.biner.dariBiner("012")));
    uji("penjumlahan biner", () => sama(mesin.biner.tambah("1010", "0011").hasil, "1101"));
    uji("limpahan biner", () => sama(mesin.biner.tambah("1111", "0001").limpahan, true));
    uji("operasi DAN", () => sama(mesin.biner.operasi(6, 3, "DAN"), 2));
    uji("operasi ATAU", () => sama(mesin.biner.operasi(6, 3, "ATAU"), 7));
    uji("operasi XOR", () => sama(mesin.biner.operasi(6, 3, "XOR"), 5));
    uji("aritmetika tambah", () => sama(mesin.aritmetika.hitung("tambah", 19, 23), 42));
    uji("aritmetika kurang", () => sama(mesin.aritmetika.hitung("kurang", 19, 23), -4));
    uji("aritmetika kali", () => sama(mesin.aritmetika.hitung("kali", 7, 6), 42));
    uji("aritmetika bagi", () => sama(mesin.aritmetika.hitung("bagi", 42, 6), 7));
    uji("FPB", () => sama(mesin.aritmetika.fpb(84, 30), 6));
    uji("KPK", () => sama(mesin.aritmetika.kpk(12, 18), 36));
    uji("faktorial", () => sama(mesin.aritmetika.faktorial(5), 120));
    uji("bilangan prima", () => sama(mesin.aritmetika.prima(97), true));
    uji("Fibonacci", () => sama(mesin.aritmetika.fibonacci(10), 55));
    uji("algoritma pengurutan", () => sama(mesin.algoritma.urutGabung([4, 1, 3, 2]).join(","), "1,2,3,4"));
    uji("algoritma pencarian", () => sama(mesin.algoritma.cariBiner([1, 3, 5, 7], 5), 2));
    uji("status kesehatan", () => sama(mesin.kesehatan().nama, "MESIN_INTEGRASI_PLANETBINTANG"));

    const ringkasan = Object.freeze({
      jumlah: hasil.length,
      lulus: hasil.filter(item => item.status === "LULUS").length,
      gagal: hasil.filter(item => item.status === "GAGAL").length,
      hasil: Object.freeze(hasil)
    });

    if (global.console && typeof global.console.info === "function") {
      global.console.info("[PLANETBINTANG] Pengujian integrasi", ringkasan);
    }
    if (typeof global.dispatchEvent === "function" && typeof global.CustomEvent === "function") {
      global.dispatchEvent(new CustomEvent("pb:uji:integrasi", { detail: ringkasan }));
    }
    return ringkasan;
  }

  global.PBIntegrasiUji = Object.freeze({ jalankan });
  if (global.document) {
    const mulai = () => {
      try { jalankan(); }
      catch (galat) {
        if (global.console) global.console.error("[PLANETBINTANG] Pengujian integrasi gagal dimulai.", galat);
      }
    };
    if (global.document.readyState === "loading") {
      global.document.addEventListener("DOMContentLoaded", mulai, { once: true });
    } else {
      mulai();
    }
  }
})(globalThis);

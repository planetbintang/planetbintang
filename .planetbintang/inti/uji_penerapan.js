/* Pengujian penerapan identitas, protokol PB, biner, dan aritmetika. */
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const jalur = require("node:path");
const berkasMesin = jalur.join(__dirname, "mesin_resolusi_identitas.js");
const kode = fs.readFileSync(berkasMesin, "utf8");
const ruang = { URL, BigInt, console, dispatchEvent() {}, CustomEvent: function (nama, opsi) { this.type=nama; this.detail=opsi.detail; } };
ruang.globalThis = ruang;
vm.runInNewContext(kode, ruang, { filename: berkasMesin });
const mesin = ruang.PBResolusi;
assert.ok(mesin, "Mesin resolusi harus tersedia");
const kasus = [
  [".", "web"],
  [":", "web"],
  ["planetbintang", "web"],
  ["planetbintang/planetbintang.github.io", "web"],
  ["pb://planetbintang", "web"],
  ["pb://planetbintang.github.io", "web"],
  ["pb://planetbintang.com", "domain"],
  ["pb://com.planetbintang", "domain"],
  ["https://github.com/planetbintang", "pemilik"],
  ["https://github.com/planetbintang/planetbintang.github.io", "repositori"]
];
for (const [alamat, nama] of kasus) assert.equal(mesin.alamat.uraikan(alamat).nama, nama, alamat);
assert.equal(mesin.biner.keBiner(42), "101010");
assert.equal(mesin.biner.dariBiner("101010"), 42);
assert.equal(mesin.biner.tambah("1111", "0001").hasil, "10000");
assert.equal(mesin.aritmetika("tambah", 20, 22), 42);
assert.equal(mesin.aritmetika("kurang", 50, 8), 42);
assert.equal(mesin.aritmetika("kali", 7, 6), 42);
assert.equal(mesin.aritmetika("bagi", 84, 2), 42);
assert.throws(() => mesin.alamat.uraikan("pb://host-asing"), /tidak terdaftar/);
assert.throws(() => mesin.alamat.uraikan("https://contoh.invalid/"), /tidak termasuk/);
assert.throws(() => mesin.alamat.uraikan("pb://planetbintang/.."), /ditolak/);
assert.throws(() => mesin.biner.dariBiner("102"), /Biner/);
assert.throws(() => mesin.aritmetika("bagi", 1, 0), /nol/);
const hasil = mesin.periksa();
assert.equal(hasil.status, "LULUS");
console.log(JSON.stringify({ sistem:"PLANETBINTANG", status:"LULUS", jumlahKasus:kasus.length+13, hasil:hasil.pemeriksaan }, null, 2));

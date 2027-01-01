import assert from "node:assert/strict";
import { uraikanAlamat, bentukAlamat, pecahIdentitas } from "./pengurai_alamat.mjs";
import { teksKeBiner, binerKeTeks, jumlahBiner, kurangBiner, kaliBiner, bagiBiner, operasiBit, bukanBiner } from "./mesin_biner.mjs";
import { MesinResolusi } from "./mesin_resolusi.mjs";

const alamat = uraikanAlamat("pb://planetbintang.github.io:galeri");
assert.equal(alamat.skema, "pb://");
assert.equal(alamat.nama, "planetbintang.github.io");
assert.equal(alamat.rute, "galeri");
assert.equal(alamat.kanonis, "pb://planetbintang.github.io:galeri");
assert.equal(bentukAlamat("planetbintang.github.io", "galeri"), "pb://planetbintang.github.io:galeri");
assert.equal(pecahIdentitas("planetbintang/planetbintang.github.io").tingkat, 2);
assert.throws(() => uraikanAlamat("pb://../rahasia"), SyntaxError);
assert.throws(() => uraikanAlamat("pb://tujuan:rute:lain"), SyntaxError);

const biner = teksKeBiner("PB");
assert.equal(binerKeTeks(biner), "PB");
assert.equal(jumlahBiner("1010", "0011"), "1101");
assert.equal(kurangBiner("1010", "0011"), "111");
assert.equal(kaliBiner("101", "10"), "1010");
assert.deepEqual(bagiBiner("1100", "10"), { hasil: "110", sisa: "0" });
assert.equal(operasiBit("1100", "1010", "DAN"), "1000");
assert.equal(operasiBit("1100", "1010", "ATAU"), "1110");
assert.equal(operasiBit("1100", "1010", "XOR"), "110");
assert.equal(bukanBiner("1010", 4), "0101");
assert.throws(() => bagiBiner("101", "0"), RangeError);

const mesin = new MesinResolusi();
const hasil = mesin.selesaikan("pb://planetbintang.github.io:galeri");
assert.equal(hasil.tujuan, "https://planetbintang.github.io/galeri");
assert.equal(mesin.riwayat().length, 1);
assert.throws(() => mesin.selesaikan("pb://identitas.tidak.terdaftar"), /belum terdaftar/u);
mesin.daftarkan("pb://ruang.uji", "https://planetbintang.github.io/uji");
assert.equal(mesin.selesaikan("pb://ruang.uji").tujuan, "https://planetbintang.github.io/uji");
assert.throws(() => mesin.daftarkan("pb://tujuan.http", "http://example.com"), /HTTPS/u);
assert.equal(mesin.bersihkanRiwayat(), true);
assert.equal(mesin.riwayat().length, 0);

console.log("SELURUH PENGUJIAN MESIN PLANETBINTANG BERHASIL.");

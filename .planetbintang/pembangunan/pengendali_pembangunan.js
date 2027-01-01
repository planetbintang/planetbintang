/* Pengendali pembangunan skala besar PlanetBintang.
 * Menghitung target, memeriksa keluaran, dan mencegah klaim jumlah yang tidak terbukti.
 * Tidak menulis atau menghapus berkas repositori secara otomatis.
 */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const TARGET = Object.freeze({ jumlahBerkas: 5000, barisPerBerkas: 1500, jumlahBaris: 7500000 });
const AKAR = path.resolve(process.argv[2] || ".");
const EKSTENSI = new Set([".js", ".mjs", ".cjs", ".html", ".css", ".reic", ".reicss", ".reicjs", ".reicdb", ".reicg", ".md"]);

function berjalanDiDalam(akar, tujuan) {
  const relatif = path.relative(akar, tujuan);
  return relatif === "" || (!relatif.startsWith("..") && !path.isAbsolute(relatif));
}
function daftarBerkas(direktori, hasil = []) {
  for (const entri of fs.readdirSync(direktori, { withFileTypes: true })) {
    if (entri.name === ".git" || entri.name === "node_modules") continue;
    const tujuan = path.join(direktori, entri.name);
    if (!berjalanDiDalam(AKAR, tujuan)) throw new Error("Jalur keluar dari akar ditolak.");
    if (entri.isDirectory()) daftarBerkas(tujuan, hasil);
    else if (entri.isFile() && EKSTENSI.has(path.extname(entri.name).toLowerCase())) hasil.push(tujuan);
  }
  return hasil;
}
function hitungBaris(teks) {
  if (teks.length === 0) return 0;
  return teks.split(/\r\n|\n|\r/).length;
}
function sidik(teks) {
  return crypto.createHash("sha256").update(teks, "utf8").digest("hex");
}
function periksaBerkas(berkas) {
  const isi = fs.readFileSync(berkas, "utf8");
  const baris = hitungBaris(isi);
  return Object.freeze({
    jalur: path.relative(AKAR, berkas).split(path.sep).join("/"),
    baris,
    memenuhi: baris >= TARGET.barisPerBerkas,
    kosong: isi.trim().length === 0,
    sidikSha256: sidik(isi)
  });
}
function bangunLaporan() {
  const daftar = daftarBerkas(AKAR);
  const hasil = daftar.map(periksaBerkas);
  const totalBaris = hasil.reduce((jumlah, item) => jumlah + item.baris, 0);
  const kosong = hasil.filter(item => item.kosong);
  const kurangBaris = hasil.filter(item => !item.memenuhi);
  const laporan = {
    sistem: "PLANETBINTANG",
    versi: "1.0.0",
    target: TARGET,
    aktual: {
      jumlahBerkas: hasil.length,
      jumlahBaris: totalBaris,
      berkasKosong: kosong.length,
      berkasKurangBaris: kurangBaris.length
    },
    kekurangan: {
      berkas: Math.max(0, TARGET.jumlahBerkas - hasil.length),
      baris: Math.max(0, TARGET.jumlahBaris - totalBaris)
    },
    terpenuhi: hasil.length >= TARGET.jumlahBerkas &&
      totalBaris >= TARGET.jumlahBaris &&
      kosong.length === 0 && kurangBaris.length === 0,
    rincian: hasil
  };
  return laporan;
}
function main() {
  const laporan = bangunLaporan();
  const keluaran = process.argv[3] ? path.resolve(process.argv[3]) : null;
  if (keluaran) {
    if (!berjalanDiDalam(AKAR, keluaran)) throw new Error("Lokasi laporan harus berada di dalam akar pemeriksaan.");
    fs.mkdirSync(path.dirname(keluaran), { recursive: true });
    fs.writeFileSync(keluaran, JSON.stringify(laporan, null, 2) + "\n", "utf8");
  }
  process.stdout.write(JSON.stringify({
    sistem: laporan.sistem,
    target: laporan.target,
    aktual: laporan.aktual,
    kekurangan: laporan.kekurangan,
    terpenuhi: laporan.terpenuhi
  }, null, 2) + "\n");
  if (!laporan.terpenuhi) process.exitCode = 2;
}
if (require.main === module) main();
module.exports = Object.freeze({ TARGET, hitungBaris, periksaBerkas, bangunLaporan });

/* Pemeriksa kapasitas dan mutu sistem PlanetBintang.
 * Memeriksa berkas nyata; tidak membuat baris pengisi atau mengubah berkas lama.
 * Jalankan dengan: node .planetbintang/inti/pemeriksa_kapasitas.js
 */
"use strict";

const fs = require("node:fs/promises");
const path = require("node:path");

const AKAR = path.resolve(process.cwd());
const SASARAN = path.join(AKAR, ".planetbintang");
const JUMLAH_BERKAS = 5000;
const BARIS_MINIMUM = 1500;
const EKSTENSI_KODE = new Set([
  ".js", ".mjs", ".cjs", ".html", ".css", ".reic",
  ".reicss", ".reicjs", ".reicg", ".aeea", ".ae",
  ".ea", ".ieje", ".nz"
]);
const NAMA_BERBAHAYA = new Set(["node_modules", ".git", ".cache"]);

function relatif(lokasi) {
  return path.relative(AKAR, lokasi).split(path.sep).join("/");
}

async function telusuri(lokasi, hasil) {
  let entri;
  try {
    entri = await fs.readdir(lokasi, { withFileTypes: true });
  } catch (galat) {
    hasil.kesalahan.push({ lokasi: relatif(lokasi), pesan: galat.message });
    return;
  }
  for (const entriSistem of entri) {
    if (NAMA_BERBAHAYA.has(entriSistem.name)) continue;
    const tujuan = path.join(lokasi, entriSistem.name);
    if (entriSistem.isDirectory()) {
      await telusuri(tujuan, hasil);
      continue;
    }
    if (!entriSistem.isFile()) continue;
    const ekstensi = path.extname(entriSistem.name).toLowerCase();
    if (!EKSTENSI_KODE.has(ekstensi)) continue;
    hasil.berkas.push(tujuan);
  }
}

async function periksaBerkas(lokasi) {
  const isi = await fs.readFile(lokasi, "utf8");
  const baris = isi.split(/\r?\n/);
  const isiNyata = baris.filter(item => item.trim().length > 0);
  const barisPengisi = isiNyata.filter(item =>
    /^(?:\/\/|#|\/\*|\*|<!--)?\s*(?:baris|pengisi|placeholder|lorem ipsum)\s*\d*\s*(?:\*\/|-->)?$/i.test(item.trim())
  );
  return {
    lokasi: relatif(lokasi),
    jumlahBaris: baris.length,
    barisBerisi: isiNyata.length,
    memenuhiBatas: baris.length >= BARIS_MINIMUM,
    terindikasiPengisi: barisPengisi.length > 0
  };
}

async function jalankan() {
  const hasil = { berkas: [], kesalahan: [] };
  await telusuri(SASARAN, hasil);
  const rincian = [];
  for (const lokasi of hasil.berkas) {
    try {
      rincian.push(await periksaBerkas(lokasi));
    } catch (galat) {
      hasil.kesalahan.push({ lokasi: relatif(lokasi), pesan: galat.message });
    }
  }

  const memenuhi = rincian.filter(item => item.memenuhiBatas && !item.terindikasiPengisi);
  const kurang = rincian.filter(item => !item.memenuhiBatas);
  const pengisi = rincian.filter(item => item.terindikasiPengisi);
  const jumlahBaris = rincian.reduce((jumlah, item) => jumlah + item.jumlahBaris, 0);
  const laporan = {
    nama: "PEMERIKSA KAPASITAS PLANETBINTANG",
    sasaran: relatif(SASARAN),
    ketentuan: {
      jumlahBerkasMinimum: JUMLAH_BERKAS,
      barisMinimumPerBerkas: BARIS_MINIMUM,
      jumlahBarisMinimumKeseluruhan: JUMLAH_BERKAS * BARIS_MINIMUM
    },
    hasil: {
      jumlahBerkasKode: rincian.length,
      berkasMemenuhi: memenuhi.length,
      berkasKurangBaris: kurang.length,
      berkasTerindikasiPengisi: pengisi.length,
      jumlahBarisTerhitung: jumlahBaris,
      jumlahBarisYangMasihDibutuhkan:
        Math.max(0, JUMLAH_BERKAS * BARIS_MINIMUM - jumlahBaris),
      jumlahBerkasYangMasihDibutuhkan:
        Math.max(0, JUMLAH_BERKAS - rincian.length),
      kesalahanPembacaan: hasil.kesalahan.length
    },
    status:
      rincian.length >= JUMLAH_BERKAS &&
      memenuhi.length === JUMLAH_BERKAS &&
      hasil.kesalahan.length === 0
        ? "MEMENUHI_KETENTUAN"
        : "BELUM_MEMENUHI_KETENTUAN",
    rincianKurang: kurang.slice(0, 100),
    rincianPengisi: pengisi.slice(0, 100),
    kesalahan: hasil.kesalahan
  };

  const tujuanLaporan = path.join(SASARAN, "laporan_kapasitas.json");
  await fs.mkdir(SASARAN, { recursive: true });
  await fs.writeFile(tujuanLaporan, JSON.stringify(laporan, null, 2) + "\n", "utf8");
  process.stdout.write(JSON.stringify(laporan, null, 2) + "\n");
  if (laporan.status !== "MEMENUHI_KETENTUAN") process.exitCode = 1;
}

jalankan().catch(galat => {
  process.stderr.write("Pemeriksaan gagal: " + galat.message + "\n");
  process.exitCode = 1;
});

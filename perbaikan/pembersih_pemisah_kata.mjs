#!/usr/bin/env node
/**
 * Pembersih pemisah kata PlanetBintang.
 * Mengubah hanya pemisah kata berbentuk "kata \ kata" menjadi "kata_kata".
 * Jalur, URL, garis miring terbalik ganda, dan karakter pelolos tetap utuh.
 */
import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync, writeFileSync } from "node:fs";

const terapkan = process.argv.includes("--terapkan");
const batasUkuran = 25 * 1024 * 1024;
const pola = /([\p{L}\p{N}])[ \t]+\\[ \t]+(?=[\p{L}\p{N}])/gu;
const daftar = execFileSync("git", ["ls-files", "-z"], {
  encoding: "utf8",
  maxBuffer: 64 * 1024 * 1024
}).split("\0").filter(Boolean);

let diperiksa = 0;
let terdeteksi = 0;
let diperbaiki = 0;
let dilewati = 0;
let gagal = 0;

for (const nama of daftar) {
  try {
    const status = lstatSync(nama);
    if (!status.isFile() || status.size > batasUkuran) {
      dilewati++;
      continue;
    }

    const data = readFileSync(nama);
    if (data.includes(0)) {
      dilewati++;
      continue;
    }

    const isi = data.toString("utf8");
    if (!Buffer.from(isi, "utf8").equals(data)) {
      dilewati++;
      continue;
    }

    diperiksa++;
    const hasil = isi.replace(pola, "$1_");
    if (hasil === isi) continue;

    terdeteksi++;
    if (terapkan) {
      writeFileSync(nama, hasil, "utf8");
      diperbaiki++;
      process.stdout.write("DIPERBAIKI " + nama + "\n");
    } else {
      process.stdout.write("TERDETEKSI " + nama + "\n");
    }
  } catch (galat) {
    gagal++;
    process.stderr.write("GAGAL " + nama + ": " + galat.message + "\n");
  }
}

const laporan = {
  berkas_tercatat: daftar.length,
  berkas_diperiksa: diperiksa,
  berkas_terdeteksi: terdeteksi,
  berkas_diperbaiki: diperbaiki,
  berkas_dilewati: dilewati,
  berkas_gagal: gagal,
  mode: terapkan ? "terapkan" : "periksa"
};
process.stdout.write(JSON.stringify(laporan, null, 2) + "\n");

if (!terapkan && terdeteksi > 0) {
  process.stdout.write("Terapkan perubahan dengan: node perbaikan/pembersih_pemisah_kata.mjs --terapkan\n");
}
if (gagal > 0) process.exitCode = 1;

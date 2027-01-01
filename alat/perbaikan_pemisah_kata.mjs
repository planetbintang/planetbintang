#!/usr/bin/env node
/**
 * Pemindai dan perbaikan pemisah kata PlanetBintang.
 * Jalankan dari akar repositori: node alat/perbaikan_pemisah_kata.mjs
 * Terapkan perubahan: node alat/perbaikan_pemisah_kata.mjs --terapkan
 *
 * Hanya berkas teks dokumentasi dan data yang diproses. Berkas program,
 * jalur, URL, ekspresi reguler, dan sintaks pelolosan tidak disentuh.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';

const terapkan = process.argv.includes('--terapkan');
const ekstensiAman = new Set([
  '.md', '.txt', '.aeea', '.ae', '.ea', '.ieje', '.nz',
  '.konfig', '.reicg'
]);
const polaPemisah = /([\p{L}\p{N}])\\[ \t]*([\p{L}\p{N}])/gu;

function daftarBerkas() {
  const keluaran = execFileSync('git', ['ls-files', '-z'], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024
  });
  return keluaran.split('\0').filter(Boolean);
}

function bacaTeks(lokasi) {
  const data = readFileSync(lokasi);
  if (data.includes(0)) return null;
  const isi = data.toString('utf8');
  return Buffer.from(isi, 'utf8').equals(data) ? isi : null;
}

function perbaikiIsi(isi) {
  return isi.replace(polaPemisah, '$1_$2');
}

function jalankan() {
  const berkas = daftarBerkas();
  let diperiksa = 0;
  let ditemukan = 0;
  let diubah = 0;
  const laporan = [];

  for (const lokasi of berkas) {
    if (!ekstensiAman.has(extname(lokasi).toLowerCase())) continue;
    const isi = bacaTeks(lokasi);
    if (isi === null) continue;
    diperiksa += 1;

    const hasil = perbaikiIsi(isi);
    if (hasil === isi) continue;

    ditemukan += 1;
    const jumlah = [...isi.matchAll(polaPemisah)].length;
    laporan.push({ lokasi, jumlah });
    if (terapkan) {
      writeFileSync(lokasi, hasil, 'utf8');
      diubah += 1;
    }
  }

  console.log('PEMINDAIAN PEMISAH KATA PLANETBINTANG');
  console.log('Berkas terlacak: ' + berkas.length);
  console.log('Berkas teks aman diperiksa: ' + diperiksa);
  console.log('Berkas dengan pemisah kata: ' + ditemukan);
  for (const item of laporan) {
    console.log((terapkan ? 'DIPERBAIKI ' : 'DITEMUKAN ') +
      item.lokasi + ' (' + item.jumlah + ' kemunculan)');
  }
  console.log('Berkas diubah: ' + diubah);
  console.log(terapkan
    ? 'Perbaikan selesai. Tinjau perubahan sebelum membuat komit.'
    : 'Mode pemeriksaan saja. Gunakan --terapkan untuk menulis perubahan.');
}

try {
  jalankan();
} catch (galat) {
  console.error('Perbaikan gagal: ' + galat.message);
  process.exitCode = 1;
}

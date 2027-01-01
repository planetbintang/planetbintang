#!/usr/bin/env node
/**
 * PEMBUAT 14.000 BERKAS PTL HDD
 * Bahasa Indonesia. Membuat berkas satuan, bukan arsip.
 * Jalankan: node ptlhdd/generasi-berkas.mjs [folder-keluaran]
 */
import fs from "node:fs";
import path from "node:path";

const tujuan = path.resolve(process.argv[2] || "keluaran-ptl-hdd");
const kelompok = [
  "pengenal_perangkat", "pengendali_perangkat", "bahasa_mesin",
  "pengelola_penyimpanan", "pengelola_partisi", "pemuat_boot",
  "pengelola_proses", "pemantauan_dan_pemulihan", "keamanan_dan_izin",
  "antarmuka_dan_dokumentasi", "pengujian_dan_validasi",
  "layanan_perangkat", "konfigurasi_dan_identitas", "integrasi_dan_penerapan"
];
const jenis = ["aeea", "ae", "ea", "ieje", "nz"];
const kata = [
  "identitas","perangkat","pengendali","pengenalan","pemeriksaan",
  "pembacaan","penulisan","penyimpanan","kapasitas","sektor",
  "partisi","akar","jalur","sambungan","antarmuka","layanan",
  "proses","pemulihan","cadangan","keamanan","izin","konfigurasi",
  "pengaturan","pemantauan","kondisi","status","perintah","masukan",
  "keluaran","pemetaan","pengujian","validasi","pengaktifan",
  "penonaktifan","pemasangan","pelepasan","penyelarasan","pengandar",
  "memori","cakram","media","jaringan","alamat","sumber","tujuan",
  "urutan","pemuat","mulai","berhenti","catatan","laporan"
];
const boot = [
  { nama: "USB", urutan: 1, fungsi: "Memulai sistem dari media USB yang terdeteksi dan tervalidasi." },
  { nama: "CD", urutan: 2, fungsi: "Memulai sistem dari media cakram optik yang dapat dibaca." },
  { nama: "NETWORK_IP", urutan: 3, fungsi: "Memulai sistem melalui jaringan IP dan sumber boot yang sah." }
];
const partisi = [
  { nomor: 1, identitas: "./", nama: "ruang_data", fungsi: "Ruang data dan berkas pengguna." },
  { nomor: 2, identitas: "/", nama: "akar_sistem", fungsi: "Akar sistem, konfigurasi, layanan, dan proses." }
];
const aman = [
  "operasi_merusak = dilarang_tanpa_persetujuan",
  "pemeriksaan_perangkat = wajib",
  "pemeriksaan_identitas = wajib",
  "hak_akses = wajib",
  "cadangan_sebelum_perubahan = wajib",
  "penulisan_sektor = nonaktif_secara_bawaan"
];
fs.mkdirSync(tujuan, { recursive: true });
let jumlah = 0;
for (let g = 0; g < kelompok.length; g++) {
  const folder = path.join(tujuan, kelompok[g]);
  fs.mkdirSync(folder, { recursive: true });
  for (let n = 1; n <= 1000; n++) {
    const ekstensi = jenis[(n - 1 + g) % jenis.length];
    const istilah = kata[(n - 1) % kata.length];
    const nama = `${istilah}_${String(n).padStart(4, "0")}.${ekstensi}`;
    const isi = [
      "# PTL HDD — BERKAS KOMPONEN",
      "# Bahasa: Indonesia",
      `kelompok = "${kelompok[g]}"`,
      `nomor_berkas = ${n}`,
      `nama_komponen = "${istilah}"`,
      `ekstensi = ".${ekstensi}"`,
      'sistem = "PTL HDD"',
      'arsitektur = "hardware_bahasa_mesin"',
      'partisi_1 = "./"',
      'partisi_2 = "/"',
      'urutan_boot = "USB, CD, NETWORK IP"',
      'status = "terdefinisi"',
      "",
      "[boot]",
      ...boot.map(x => `${x.urutan}_${x.nama.toLowerCase()} = "${x.fungsi}"`),
      "",
      "[partisi]",
      ...partisi.map(x => `partisi_${x.nomor} = "${x.identitas} — ${x.fungsi}"`),
      "",
      "[pengamanan]",
      ...aman,
      "",
      "[keterangan]",
      'tujuan = "Definisi komponen PTL HDD; bukan perintah tulis perangkat fisik."',
      'validasi = "Periksa perangkat, identitas, kapasitas, dan izin sebelum operasi."',
      ""
    ].join("\n");
    fs.writeFileSync(path.join(folder, nama), isi, { flag: "wx" });
    jumlah++;
  }
}
const ringkasan = [
  "# HASIL PEMBUATAN PTL HDD",
  `jumlah_berkas = ${jumlah}`,
  `jumlah_folder = ${kelompok.length}`,
  'partisi_1 = "./"',
  'partisi_2 = "/"',
  'boot = "USB, CD, NETWORK IP"',
  'bahasa = "Indonesia"',
  'format = "berkas satuan; bukan arsip"',
  ""
].join("\n");
fs.writeFileSync(path.join(tujuan, "ringkasan_pembuatan.nz"), ringkasan, { flag: "wx" });
console.log(`Selesai: ${jumlah} berkas komponen dalam ${kelompok.length} folder di ${tujuan}`);

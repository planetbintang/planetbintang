"use strict";

/*
 * PB_PEMERIKSA_INFRASTRUKTUR √
 * Pemeriksaan kesiapan infrastruktur tanpa membuat sumber daya berbayar.
 * Jalankan: node pb_layanan_awan/pb_pemeriksa_infrastruktur.js
 */
const fs = require("node:fs");
const path = require("node:path");

const akar = path.resolve(__dirname, "..");
const berkas = {
  katalog: path.join(__dirname, "PB_KATALOG_LAYANAN_AWAN.json"),
  konfigurasi: path.join(__dirname, "PB_KONFIGURASI_PENYEDIA.json"),
  arsitektur: path.join(__dirname, "PB_ARSITEKTUR_LAYANAN_AWAN.md"),
  panduan: path.join(__dirname, "PB_PANDUAN_KONEKSI_PENYEDIA.md"),
  peladen: path.join(akar, "pb_peladen_mandiri", "server.js"),
  susunan: path.join(akar, "pb_peladen_mandiri", "compose.yaml"),
  basisData: path.join(akar, "pb_peladen_mandiri", "struktur_basis_data.sql"),
  lingkungan: path.join(akar, "pb_peladen_mandiri", "lingkungan.contoh"),
  petunjuk: path.join(akar, "PB_PETUNJUK_PEMASANGAN_VPS.md")
};

const pemeriksaan = [];
function catat(nama, lulus, rincian, tingkat = "wajib") {
  pemeriksaan.push({ nama, status: lulus ? "lulus" : "perlu_tindakan", tingkat, rincian });
}
function bacaJson(lokasi) {
  return JSON.parse(fs.readFileSync(lokasi, "utf8"));
}
function periksaBerkas(nama, lokasi) {
  const ada = fs.existsSync(lokasi) && fs.statSync(lokasi).isFile();
  catat(nama, ada, ada ? "Berkas tersedia." : "Berkas belum ditemukan.");
  return ada;
}
function periksaKonfigurasi() {
  const lokasi = berkas.konfigurasi;
  if (!periksaBerkas("Konfigurasi penyedia", lokasi)) return;
  const data = bacaJson(lokasi);
  const belumDisetujui = data.provisioning && data.provisioning.diizinkan === false;
  const belumAdaPenyedia = data.penyedia && data.penyedia.status === "belum_dipilih";
  const tanpaRahasia = data.rahasia && data.rahasia.disimpan_di_repositori === false;
  catat("Pengaman provisioning", belumDisetujui,
    belumDisetujui ? "Pembuatan sumber daya tetap dinonaktifkan." : "Hentikan: provisioning belum dikunci.");
  catat("Pilihan penyedia", belumAdaPenyedia,
    belumAdaPenyedia ? "Penyedia belum dipilih; sesuai keputusan evaluasi." : "Periksa keputusan pemilik.");
  catat("Penyimpanan rahasia", tanpaRahasia,
    tanpaRahasia ? "Rahasia tidak ditetapkan untuk repositori." : "Rahasia tidak boleh disimpan di repositori.");
  const batas = Number(data.anggaran && data.anggaran.batas_bulanan_idr);
  catat("Batas evaluasi biaya", Number.isFinite(batas) && batas > 0,
    Number.isFinite(batas) ? "Batas evaluasi tercatat: Rp" + batas.toLocaleString("id-ID") + "/bulan." : "Batas biaya belum sah.");
}
function periksaKatalog() {
  if (!periksaBerkas("Katalog layanan", berkas.katalog)) return;
  const data = bacaJson(berkas.katalog);
  catat("Pusat kendali", data.pusat === "√", "Identitas pusat harus √.");
  catat("Pengelola", data.pemilik_sistem === "planetbintang",
    "Pengelola produk harus planetbintang.");
  const kebijakan = data.kebijakan || {};
  catat("Tanpa Actions", kebijakan.tanpa_github_actions === true &&
    kebijakan.tanpa_github_workflows === true,
    "GitHub Actions dan Workflows tidak digunakan.");
  catat("Perlindungan data lama", kebijakan.tanpa_penghapusan_otomatis === true,
    "Penghapusan otomatis harus dinonaktifkan.");
}
function ringkasan() {
  const gagal = pemeriksaan.filter(item => item.status !== "lulus");
  const wajibGagal = gagal.filter(item => item.tingkat === "wajib");
  const hasil = {
    sistem: "√",
    nama: "PB_Awan",
    mode: "evaluasi_dan_kesiapan_kode",
    provisioning: "dinonaktifkan",
    sumber_daya_berbayar_dibuat: false,
    total_pemeriksaan: pemeriksaan.length,
    lulus: pemeriksaan.length - gagal.length,
    perlu_tindakan: gagal.length,
    penghambat_wajib: wajibGagal.length,
    pemeriksaan
  };
  process.stdout.write(JSON.stringify(hasil, null, 2) + "\n");
  if (wajibGagal.length) process.exitCode = 1;
}
function utama() {
  for (const [nama, lokasi] of Object.entries(berkas)) {
    if (nama === "katalog" || nama === "konfigurasi") continue;
    periksaBerkas("Komponen " + nama, lokasi);
  }
  periksaKatalog();
  periksaKonfigurasi();
  ringkasan();
}
try {
  utama();
} catch (galat) {
  process.stderr.write("Pemeriksaan PB Awan gagal: " + galat.message + "\n");
  process.exitCode = 1;
}

import assert from "node:assert/strict";
import { buatPenanganPermintaanPlanetBintang } from "./penghubung_permintaan.js";

const audit = [];
const keamanan = {
  autentikasi: async () => ({ id: "pengguna_uji" }),
  otorisasi: async (_sesi, konteks) => konteks.izin === "baca" || konteks.izin === "kelola",
  verifikasiCsrf: async () => true
};
const basisData = {
  ambilPengaturanPlugin: async () => null,
  catatAuditPlugin: async (catatan) => audit.push(catatan),
  periksaKesehatan: async () => ({ status: "siap", tersambung: true })
};
const penangan = buatPenanganPermintaanPlanetBintang({
  penanganLama: async () => new Response("Rute lama tetap berfungsi.", { status: 200 }),
  keamanan,
  basisData,
  penyedia: {}
});

const statusUmum = await penangan(new Request("https://planetbintang.com/api/planetbintang/plugin/status"));
const umum = await statusUmum.json();
assert.equal(statusUmum.status, 200);
assert.equal(umum.jumlah_plugin, 50);
assert.ok(umum.jumlah_operasi > 0);
assert.equal(umum.penangan_tersedia, 0);

const statusDns = await penangan(new Request("https://planetbintang.com/api/planetbintang/plugin/plugin_11_pengelola_dns/status"));
const dns = await statusDns.json();
assert.equal(statusDns.status, 200);
assert.equal(dns.jumlah_operasi, 4);
assert.equal(dns.penangan_tersedia, 0);

const operasiTanpaPenyedia = await penangan(new Request("https://planetbintang.com/api/planetbintang/plugin/plugin_11_pengelola_dns/daftar_rekaman_dns"));
assert.equal(operasiTanpaPenyedia.status, 503);

const ruteLama = await penangan(new Request("https://planetbintang.com/ruang-lama"));
assert.equal(await ruteLama.text(), "Rute lama tetap berfungsi.");

console.log("Lulus: gerbang plugin, status agregat, status DNS, operasi tanpa penyedia ditolak, dan rute lama tetap diteruskan.");

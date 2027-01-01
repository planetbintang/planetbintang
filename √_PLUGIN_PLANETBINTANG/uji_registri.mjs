import assert from "node:assert/strict";
import { daftarPluginPeladen } from "./registri_peladen.js";
const METODE = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);
assert.equal(daftarPluginPeladen.length, 50, "Jumlah plugin harus tepat 50.");
assert.equal(new Set(daftarPluginPeladen.map((p) => p.id)).size, 50, "ID plugin harus unik.");
let jumlahOperasi = 0;
for (const plugin of daftarPluginPeladen) {
  assert.ok(plugin.id && plugin.nama && Array.isArray(plugin.operasi), "Pengaturan plugin wajib lengkap.");
  assert.ok(plugin.operasi.length > 0, "Setiap plugin wajib memiliki operasi.");
  assert.equal(new Set(plugin.operasi.map((op) => op.nama)).size, plugin.operasi.length, "Nama operasi tidak boleh ganda.");
  for (const operasi of plugin.operasi) {
    jumlahOperasi++;
    assert.ok(operasi.nama, "Nama operasi wajib tersedia.");
    assert.ok(METODE.has(String(operasi.metode).toUpperCase()), "Metode HTTP tidak dikenal: " + plugin.id + ":" + operasi.nama);
    assert.ok(["baca", "kelola"].includes(operasi.izin), "Izin operasi tidak dikenal.");
    assert.equal(operasi.metode === "GET" ? operasi.izin : "kelola", operasi.izin, "Izin tidak sesuai dengan metode: " + plugin.id + ":" + operasi.nama);
  }
}
const penyimpanan = daftarPluginPeladen.find((p) => p.id === "plugin_01_penyimpanan_utama");
assert.equal(penyimpanan.operasi.find((op) => op.nama === "ambil").metode, "GET");
assert.equal(penyimpanan.operasi.find((op) => op.nama === "ambil").izin, "baca");
assert.equal(penyimpanan.operasi.find((op) => op.nama === "hapus").metode, "DELETE");
assert.equal(penyimpanan.operasi.find((op) => op.nama === "hapus").izin, "kelola");
console.log("Lulus: " + daftarPluginPeladen.length + " plugin dan " + jumlahOperasi + " operasi terdaftar.");

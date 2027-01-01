import daftar from "./daftar_plugin.json" assert { type: "json" };

const namaValid = /^[A-Za-z0-9_√]+$/;
export function ambilDaftarPlugin() {
  return daftar.plugin.filter((item) => namaValid.test(item.nama));
}
export function cariPlugin(nama) {
  return ambilDaftarPlugin().find((item) => item.nama === nama) ?? null;
}
export function kelompokPlugin() {
  return [...new Set(ambilDaftarPlugin().map((item) => item.kelompok))];
}
export default daftar;

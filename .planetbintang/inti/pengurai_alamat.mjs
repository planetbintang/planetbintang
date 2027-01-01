const SKEMA = "pb://";
const KARAKTER_TERLARANG = /[\u0000-\u001f\u007f]/u;
function teksWajib(nilai, nama) {
  if (typeof nilai !== "string" || nilai.trim() === "") throw new TypeError(nama + " wajib berupa teks.");
  if (KARAKTER_TERLARANG.test(nilai)) throw new TypeError(nama + " mengandung karakter kendali.");
  return nilai.trim();
}
export function uraikanAlamat(masukan) {
  const asli = teksWajib(masukan, "Alamat");
  const bersih = asli.replace(/\\/gu, "/");
  const menggunakanSkema = bersih.toLowerCase().startsWith(SKEMA);
  const isi = menggunakanSkema ? bersih.slice(SKEMA.length) : bersih;
  const bagianRute = isi.split(":");
  if (bagianRute.length > 2) throw new SyntaxError("Alamat hanya boleh memiliki satu pemisah titik dua.");
  const sasaran = bagianRute[0].replace(/^\/+|\/+$/gu, "");
  const rute = bagianRute.length === 2 ? bagianRute[1].replace(/^\/+|\/+$/gu, "") : "";
  if (!sasaran) throw new SyntaxError("Identitas tujuan tidak ditemukan.");
  const segmen = sasaran.split("/").filter(Boolean);
  if (segmen.some(bagian => bagian === "." || bagian === "..")) throw new SyntaxError("Segmen relatif tidak diizinkan.");
  if (segmen.some(bagian => /[?#]/u.test(bagian))) throw new SyntaxError("Kueri dan fragmen tidak diizinkan pada identitas.");
  const nama = segmen.join("/");
  const unsur = nama.split(".");
  return Object.freeze({ asli, skema: menggunakanSkema ? SKEMA : null, nama,
    segmen: Object.freeze(segmen), ruang: unsur.length > 1 ? unsur.slice(1).join(".") : "planetbintang",
    rute, bertitikDua: bagianRute.length === 2, bertitik: nama.includes("."),
    kanonis: SKEMA + nama + (rute ? ":" + rute : "") });
}
export function bentukAlamat(nama, rute = "") {
  const identitas = teksWajib(nama, "Identitas").replace(/^pb:\/\//iu, "");
  const tujuan = uraikanAlamat(identitas).nama;
  if (typeof rute !== "string") throw new TypeError("Rute harus berupa teks.");
  const jalur = rute.trim().replace(/^\/+|\/+$/gu, "");
  if (jalur.split("/").some(bagian => bagian === ".." || bagian === ".")) throw new SyntaxError("Rute relatif tidak diizinkan.");
  return SKEMA + tujuan + (jalur ? ":" + jalur : "");
}
export function pecahIdentitas(nama) {
  const hasil = uraikanAlamat(nama);
  return Object.freeze({ bagian: hasil.segmen, tingkat: hasil.segmen.length,
    namaAkar: hasil.segmen[0], namaAkhir: hasil.segmen.at(-1), ruang: hasil.ruang });
}
export const standarAlamat = Object.freeze({ skema: SKEMA, pemisahIdentitas: ".", pemisahRute: ":", penyandian: "UTF-8", versi: "1.0.0" });

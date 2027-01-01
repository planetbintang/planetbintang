import { uraikanAlamat, bentukAlamat } from "./pengurai_alamat.mjs";
const ALIAS_BAWAAN = Object.freeze({
  "planetbintang": "https://planetbintang.github.io/",
  "planetbintang.github.io": "https://planetbintang.github.io/",
  "planetbintang/planetbintang.github.io": "https://planetbintang.github.io/",
  "planetbintang.com": "https://planetbintang.com/",
  "com.planetbintang": "https://planetbintang.com/",
  ".planetbintang": "https://planetbintang.github.io/",
  ".com": "https://planetbintang.com/"
});
function alamatWeb(asal, dasar) {
  const url = new URL(dasar);
  if (url.protocol !== "https:") throw new TypeError("Tujuan publik wajib menggunakan HTTPS.");
  if (asal.rute) {
    const jalur = asal.rute.split("/");
    if (jalur.some(bagian => bagian === "." || bagian === "..")) throw new SyntaxError("Rute relatif tidak diizinkan.");
    url.pathname = [url.pathname.replace(/\/$/u, ""), ...jalur].filter(Boolean).join("/");
  }
  return url.toString();
}
export class MesinResolusi {
  #alias = new Map(Object.entries(ALIAS_BAWAAN));
  #riwayat = [];
  daftarkan(alias, tujuan) {
    const kunci = uraikanAlamat(alias).nama.toLowerCase(), url = new URL(tujuan);
    if (url.protocol !== "https:") throw new TypeError("Alias hanya boleh menuju HTTPS.");
    if (this.#alias.has(kunci)) throw new Error("Alias telah terdaftar: " + kunci);
    this.#alias.set(kunci, url.toString());
    return Object.freeze({ alias: kunci, tujuan: url.toString() });
  }
  perbarui(alias, tujuan) {
    const kunci = uraikanAlamat(alias).nama.toLowerCase(), url = new URL(tujuan);
    if (url.protocol !== "https:") throw new TypeError("Tujuan harus HTTPS.");
    this.#alias.set(kunci, url.toString());
    return Object.freeze({ alias: kunci, tujuan: url.toString() });
  }
  hapus(alias) {
    const kunci = uraikanAlamat(alias).nama.toLowerCase();
    if (Object.hasOwn(ALIAS_BAWAAN, kunci)) throw new Error("Alias bawaan tidak dapat dihapus.");
    return this.#alias.delete(kunci);
  }
  selesaikan(masukan) {
    const alamat = uraikanAlamat(masukan), kunci = alamat.nama.toLowerCase(), dasar = this.#alias.get(kunci);
    if (!dasar) { const kesalahan = new Error("Identitas belum terdaftar: " + kunci); kesalahan.kode = "PB_IDENTITAS_TIDAK_DITEMUKAN"; throw kesalahan; }
    const hasil = alamatWeb(alamat, dasar);
    const catatan = Object.freeze({ masukan: alamat.asli, kanonis: bentukAlamat(alamat.nama, alamat.rute),
      tujuan: hasil, waktu: new Date().toISOString() });
    this.#riwayat.push(catatan);
    if (this.#riwayat.length > 100) this.#riwayat.shift();
    return catatan;
  }
  daftarAlias() {
    return Array.from(this.#alias, ([alias, tujuan]) => Object.freeze({ alias, tujuan }))
      .sort((a, b) => a.alias.localeCompare(b.alias, "id"));
  }
  riwayat() { return this.#riwayat.slice(); }
  bersihkanRiwayat() { this.#riwayat.length = 0; return true; }
}
export const mesinResolusi = new MesinResolusi();
export { ALIAS_BAWAAN };

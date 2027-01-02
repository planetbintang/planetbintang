/**
 * Penghubung direktori titik dua ke mesin inti PlanetBintang.
 * Berkas ini menjadi pintu masuk protokol pb:// untuk aplikasi web.
 */
import { mesinResolusi } from "../../.planetbintang/inti/mesin_resolusi.mjs";
import { uraikanAlamat, bentukAlamat } from "../../.planetbintang/inti/pengurai_alamat.mjs";

export function periksaAlamat(alamat) {
  const hasil = uraikanAlamat(alamat);
  return Object.freeze({
    sah: true,
    skema: hasil.skema,
    identitas: hasil.nama,
    rute: hasil.rute,
    kanonis: hasil.kanonis
  });
}

export function arahkanAlamat(alamat) {
  const pemeriksaan = periksaAlamat(alamat);
  const hasil = mesinResolusi.selesaikan(pemeriksaan.kanonis);
  return Object.freeze({
    ...pemeriksaan,
    tujuan: hasil.tujuan,
    waktu: hasil.waktu
  });
}

export function buatTautan(alamat, label = alamat) {
  const hasil = arahkanAlamat(alamat);
  return Object.freeze({
    teks: String(label),
    alamatAsli: hasil.kanonis,
    tujuan: hasil.tujuan,
    atribut: Object.freeze({
      href: hasil.tujuan,
      rel: "noopener noreferrer",
      target: "_self"
    })
  });
}

export function daftarAlamat() {
  return mesinResolusi.daftarAlias();
}

export function statusProtokol() {
  return Object.freeze({
    nama: "PLANETBINTANG",
    skema: "pb://",
    pemisahIdentitas: ".",
    pemisahRute: ":",
    aktif: true,
    mesin: "ESM",
    versi: "1.0.0"
  });
}

export { mesinResolusi, uraikanAlamat, bentukAlamat };

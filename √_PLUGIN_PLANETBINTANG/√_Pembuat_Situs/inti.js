import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_27_pembuat_situs",
  "nama": "√ Pembangun website",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "pembangunan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_situs",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_situs",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "bangun_situs",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "hapus_situs",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_27_pembuat_situs",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_situs: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_situs", masukan, pilihan),
  daftar_situs: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_situs", masukan, pilihan),
  bangun_situs: (masukan = {}, pilihan = {}) => gerbang.kirim("bangun_situs", masukan, pilihan),
  hapus_situs: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_situs", masukan, pilihan)
});
export default plugin;

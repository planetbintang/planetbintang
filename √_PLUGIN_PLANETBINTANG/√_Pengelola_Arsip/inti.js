import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_07_pengelola_arsip",
  "nama": "√ Pengelola arsip",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "data",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_arsip",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_arsip",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "buka_arsip",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "hapus_arsip",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_07_pengelola_arsip",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_arsip: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_arsip", masukan, pilihan),
  daftar_arsip: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_arsip", masukan, pilihan),
  buka_arsip: (masukan = {}, pilihan = {}) => gerbang.kirim("buka_arsip", masukan, pilihan),
  hapus_arsip: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_arsip", masukan, pilihan)
});
export default plugin;

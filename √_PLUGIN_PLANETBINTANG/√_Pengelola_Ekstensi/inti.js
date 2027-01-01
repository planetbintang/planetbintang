import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_34_pengelola_ekstensi",
  "nama": "√ Pengelola ekstensi",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "pembangunan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_ekstensi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_ekstensi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "aktifkan_ekstensi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "nonaktifkan_ekstensi",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_34_pengelola_ekstensi",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_ekstensi: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_ekstensi", masukan, pilihan),
  daftar_ekstensi: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_ekstensi", masukan, pilihan),
  aktifkan_ekstensi: (masukan = {}, pilihan = {}) => gerbang.kirim("aktifkan_ekstensi", masukan, pilihan),
  nonaktifkan_ekstensi: (masukan = {}, pilihan = {}) => gerbang.kirim("nonaktifkan_ekstensi", masukan, pilihan)
});
export default plugin;

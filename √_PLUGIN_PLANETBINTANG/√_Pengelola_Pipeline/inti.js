import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_38_pengelola_pipeline",
  "nama": "√ Pengelola pipeline",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "pembangunan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_pipeline",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_pipeline",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "jalankan_pipeline",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "hentikan_pipeline",
      "metode": "POST",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_38_pengelola_pipeline",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_pipeline: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_pipeline", masukan, pilihan),
  daftar_pipeline: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_pipeline", masukan, pilihan),
  jalankan_pipeline: (masukan = {}, pilihan = {}) => gerbang.kirim("jalankan_pipeline", masukan, pilihan),
  hentikan_pipeline: (masukan = {}, pilihan = {}) => gerbang.kirim("hentikan_pipeline", masukan, pilihan)
});
export default plugin;

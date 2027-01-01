import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_22_pengelola_api",
  "nama": "√ Pengelola API",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "aplikasi",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_api",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_api",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "uji_api",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_api",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_22_pengelola_api",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_api: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_api", masukan, pilihan),
  daftar_api: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_api", masukan, pilihan),
  uji_api: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_api", masukan, pilihan),
  ubah_api: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_api", masukan, pilihan)
});
export default plugin;

import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_24_pengelola_gerbang",
  "nama": "√ Pengelola gerbang jaringan",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_gerbang",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_gerbang",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "uji_gerbang",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_gerbang",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_24_pengelola_gerbang",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_gerbang: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_gerbang", masukan, pilihan),
  daftar_gerbang: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_gerbang", masukan, pilihan),
  uji_gerbang: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_gerbang", masukan, pilihan),
  ubah_gerbang: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_gerbang", masukan, pilihan)
});
export default plugin;

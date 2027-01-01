import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_25_pengelola_rute",
  "nama": "√ Pengelola rute jaringan",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_rute",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_rute",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "uji_rute",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "hapus_rute",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_25_pengelola_rute",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_rute: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_rute", masukan, pilihan),
  daftar_rute: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_rute", masukan, pilihan),
  uji_rute: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_rute", masukan, pilihan),
  hapus_rute: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_rute", masukan, pilihan)
});
export default plugin;

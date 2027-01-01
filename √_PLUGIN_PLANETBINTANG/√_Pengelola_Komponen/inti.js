import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_33_pengelola_komponen",
  "nama": "√ Pengelola komponen",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "pembangunan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_komponen",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_komponen",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "uji_komponen",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "hapus_komponen",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_33_pengelola_komponen",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_komponen: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_komponen", masukan, pilihan),
  daftar_komponen: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_komponen", masukan, pilihan),
  uji_komponen: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_komponen", masukan, pilihan),
  hapus_komponen: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_komponen", masukan, pilihan)
});
export default plugin;

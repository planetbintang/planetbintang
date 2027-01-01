import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_29_pengelola_antarmuka",
  "nama": "√ Pengelola antarmuka",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "pembangunan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_tampilan",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_tampilan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "periksa_tampilan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_tampilan",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_29_pengelola_antarmuka",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_tampilan: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_tampilan", masukan, pilihan),
  daftar_tampilan: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_tampilan", masukan, pilihan),
  periksa_tampilan: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_tampilan", masukan, pilihan),
  ubah_tampilan: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_tampilan", masukan, pilihan)
});
export default plugin;

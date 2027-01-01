import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_30_pengelola_backend",
  "nama": "√ Pengelola backend",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "pembangunan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_layanan",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_layanan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "uji_layanan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_layanan",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_30_pengelola_backend",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_layanan: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_layanan", masukan, pilihan),
  daftar_layanan: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_layanan", masukan, pilihan),
  uji_layanan: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_layanan", masukan, pilihan),
  ubah_layanan: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_layanan", masukan, pilihan)
});
export default plugin;

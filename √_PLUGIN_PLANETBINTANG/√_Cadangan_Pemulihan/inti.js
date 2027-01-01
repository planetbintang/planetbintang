import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_06_cadangan_pemulihan",
  "nama": "√ Cadangan dan pemulihan",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "data",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_cadangan",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_cadangan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "pulihkan_cadangan",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "hapus_cadangan",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_06_cadangan_pemulihan",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_cadangan: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_cadangan", masukan, pilihan),
  daftar_cadangan: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_cadangan", masukan, pilihan),
  pulihkan_cadangan: (masukan = {}, pilihan = {}) => gerbang.kirim("pulihkan_cadangan", masukan, pilihan),
  hapus_cadangan: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_cadangan", masukan, pilihan)
});
export default plugin;

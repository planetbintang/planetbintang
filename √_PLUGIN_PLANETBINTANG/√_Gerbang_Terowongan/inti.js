import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_46_gerbang_terowongan",
  "nama": "√ Gerbang tunneling",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_gerbang_terowongan",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_gerbang",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "atur_akses",
      "metode": "PUT",
      "izin": "kelola"
    },
    {
      "nama": "cabut_akses",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_46_gerbang_terowongan",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_gerbang_terowongan: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_gerbang_terowongan", masukan, pilihan),
  daftar_gerbang: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_gerbang", masukan, pilihan),
  atur_akses: (masukan = {}, pilihan = {}) => gerbang.kirim("atur_akses", masukan, pilihan),
  cabut_akses: (masukan = {}, pilihan = {}) => gerbang.kirim("cabut_akses", masukan, pilihan)
});
export default plugin;

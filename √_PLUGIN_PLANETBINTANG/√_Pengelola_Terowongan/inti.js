import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_45_pengelola_terowongan",
  "nama": "√ Pengelola tunneling",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_terowongan",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_terowongan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "uji_terowongan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "tutup_terowongan",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_45_pengelola_terowongan",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_terowongan: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_terowongan", masukan, pilihan),
  daftar_terowongan: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_terowongan", masukan, pilihan),
  uji_terowongan: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_terowongan", masukan, pilihan),
  tutup_terowongan: (masukan = {}, pilihan = {}) => gerbang.kirim("tutup_terowongan", masukan, pilihan)
});
export default plugin;

import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_21_pengelola_http",
  "nama": "√ Pengelola HTTP",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "protokol",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_titik_http",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_titik_http",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "uji_permintaan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_titik_http",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_21_pengelola_http",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_titik_http: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_titik_http", masukan, pilihan),
  daftar_titik_http: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_titik_http", masukan, pilihan),
  uji_permintaan: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_permintaan", masukan, pilihan),
  ubah_titik_http: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_titik_http", masukan, pilihan)
});
export default plugin;

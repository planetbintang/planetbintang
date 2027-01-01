import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_41_pengelola_publikasi",
  "nama": "√ Pengelola publikasi",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "publikasi",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_publikasi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_publikasi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "terbitkan",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "batalkan_publikasi",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_41_pengelola_publikasi",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_publikasi: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_publikasi", masukan, pilihan),
  daftar_publikasi: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_publikasi", masukan, pilihan),
  terbitkan: (masukan = {}, pilihan = {}) => gerbang.kirim("terbitkan", masukan, pilihan),
  batalkan_publikasi: (masukan = {}, pilihan = {}) => gerbang.kirim("batalkan_publikasi", masukan, pilihan)
});
export default plugin;

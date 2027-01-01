import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_42_pengelola_versi",
  "nama": "√ Pengelola versi",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "kode",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_versi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_versi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "bandingkan_versi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "pulihkan_versi",
      "metode": "POST",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_42_pengelola_versi",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_versi: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_versi", masukan, pilihan),
  daftar_versi: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_versi", masukan, pilihan),
  bandingkan_versi: (masukan = {}, pilihan = {}) => gerbang.kirim("bandingkan_versi", masukan, pilihan),
  pulihkan_versi: (masukan = {}, pilihan = {}) => gerbang.kirim("pulihkan_versi", masukan, pilihan)
});
export default plugin;

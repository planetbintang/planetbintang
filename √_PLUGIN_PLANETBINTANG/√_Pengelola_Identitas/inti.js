import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_32_pengelola_identitas",
  "nama": "√ Pengelola identitas",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "keamanan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_identitas",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_identitas",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "verifikasi_identitas",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "cabut_identitas",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_32_pengelola_identitas",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_identitas: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_identitas", masukan, pilihan),
  daftar_identitas: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_identitas", masukan, pilihan),
  verifikasi_identitas: (masukan = {}, pilihan = {}) => gerbang.kirim("verifikasi_identitas", masukan, pilihan),
  cabut_identitas: (masukan = {}, pilihan = {}) => gerbang.kirim("cabut_identitas", masukan, pilihan)
});
export default plugin;

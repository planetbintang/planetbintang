import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_37_pemeriksa_kode",
  "nama": "√ Pemeriksa kode",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "kode",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "analisis_kode",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "periksa_sintaks",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "periksa_keamanan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "buat_laporan",
      "metode": "POST",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_37_pemeriksa_kode",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  analisis_kode: (masukan = {}, pilihan = {}) => gerbang.kirim("analisis_kode", masukan, pilihan),
  periksa_sintaks: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_sintaks", masukan, pilihan),
  periksa_keamanan: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_keamanan", masukan, pilihan),
  buat_laporan: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_laporan", masukan, pilihan)
});
export default plugin;

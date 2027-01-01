import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_26_pengelola_soket",
  "nama": "√ Pengelola soket",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buka_soket",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "daftar_soket",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "tutup_soket",
      "metode": "DELETE",
      "izin": "kelola"
    },
    {
      "nama": "periksa_soket",
      "metode": "GET",
      "izin": "baca"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_26_pengelola_soket",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buka_soket: (masukan = {}, pilihan = {}) => gerbang.kirim("buka_soket", masukan, pilihan),
  daftar_soket: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_soket", masukan, pilihan),
  tutup_soket: (masukan = {}, pilihan = {}) => gerbang.kirim("tutup_soket", masukan, pilihan),
  periksa_soket: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_soket", masukan, pilihan)
});
export default plugin;

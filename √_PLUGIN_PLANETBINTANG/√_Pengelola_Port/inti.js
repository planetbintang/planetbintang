import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_15_pengelola_port",
  "nama": "√ Pengelola port",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "daftarkan_port",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_port",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "periksa_port",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_port",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_15_pengelola_port",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  daftarkan_port: (masukan = {}, pilihan = {}) => gerbang.kirim("daftarkan_port", masukan, pilihan),
  daftar_port: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_port", masukan, pilihan),
  periksa_port: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_port", masukan, pilihan),
  ubah_port: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_port", masukan, pilihan)
});
export default plugin;

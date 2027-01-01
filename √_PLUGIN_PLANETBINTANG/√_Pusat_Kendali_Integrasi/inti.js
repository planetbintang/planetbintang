import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_50_pusat_kendali_integrasi",
  "nama": "√ Pusat kendali integrasi",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "inti",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "daftarkan_plugin",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_plugin",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "periksa_kesehatan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "sinkronkan_plugin",
      "metode": "POST",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_50_pusat_kendali_integrasi",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  daftarkan_plugin: (masukan = {}, pilihan = {}) => gerbang.kirim("daftarkan_plugin", masukan, pilihan),
  daftar_plugin: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_plugin", masukan, pilihan),
  periksa_kesehatan: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_kesehatan", masukan, pilihan),
  sinkronkan_plugin: (masukan = {}, pilihan = {}) => gerbang.kirim("sinkronkan_plugin", masukan, pilihan)
});
export default plugin;

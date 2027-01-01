import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_16_pemeriksa_dns",
  "nama": "√ Pemeriksa DNS",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "periksa_propagasi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "cari_rekaman",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "periksa_ns",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "periksa_mx",
      "metode": "GET",
      "izin": "baca"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_16_pemeriksa_dns",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  periksa_propagasi: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_propagasi", masukan, pilihan),
  cari_rekaman: (masukan = {}, pilihan = {}) => gerbang.kirim("cari_rekaman", masukan, pilihan),
  periksa_ns: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_ns", masukan, pilihan),
  periksa_mx: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_mx", masukan, pilihan)
});
export default plugin;

import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_10_regex_domain",
  "nama": "√ Validasi pola domain",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "domain",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "uji_pola_domain",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "validasi_domain",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "buat_pola_domain",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "periksa_subdomain",
      "metode": "GET",
      "izin": "baca"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_10_regex_domain",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  uji_pola_domain: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_pola_domain", masukan, pilihan),
  validasi_domain: (masukan = {}, pilihan = {}) => gerbang.kirim("validasi_domain", masukan, pilihan),
  buat_pola_domain: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_pola_domain", masukan, pilihan),
  periksa_subdomain: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_subdomain", masukan, pilihan)
});
export default plugin;

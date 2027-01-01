import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_14_pengelola_host",
  "nama": "√ Pengelola host",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "daftarkan_host",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_host",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "periksa_host",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_host",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_14_pengelola_host",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  daftarkan_host: (masukan = {}, pilihan = {}) => gerbang.kirim("daftarkan_host", masukan, pilihan),
  daftar_host: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_host", masukan, pilihan),
  periksa_host: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_host", masukan, pilihan),
  ubah_host: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_host", masukan, pilihan)
});
export default plugin;

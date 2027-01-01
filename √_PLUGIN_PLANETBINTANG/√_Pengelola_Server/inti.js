import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_23_pengelola_server",
  "nama": "√ Pengelola server",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "server",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "daftarkan_server",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_server",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "periksa_server",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_server",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_23_pengelola_server",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  daftarkan_server: (masukan = {}, pilihan = {}) => gerbang.kirim("daftarkan_server", masukan, pilihan),
  daftar_server: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_server", masukan, pilihan),
  periksa_server: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_server", masukan, pilihan),
  ubah_server: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_server", masukan, pilihan)
});
export default plugin;

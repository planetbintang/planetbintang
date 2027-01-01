import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_17_pengelola_subdomain",
  "nama": "√ Pengelola subdomain",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "domain",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_subdomain",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_subdomain",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_subdomain",
      "metode": "PUT",
      "izin": "kelola"
    },
    {
      "nama": "hapus_subdomain",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_17_pengelola_subdomain",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_subdomain: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_subdomain", masukan, pilihan),
  daftar_subdomain: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_subdomain", masukan, pilihan),
  ubah_subdomain: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_subdomain", masukan, pilihan),
  hapus_subdomain: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_subdomain", masukan, pilihan)
});
export default plugin;

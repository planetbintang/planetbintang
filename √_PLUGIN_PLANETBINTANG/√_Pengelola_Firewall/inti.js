import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_48_pengelola_firewall",
  "nama": "√ Pengelola firewall",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "keamanan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_aturan_firewall",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_aturan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "uji_aturan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "hapus_aturan",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_48_pengelola_firewall",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_aturan_firewall: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_aturan_firewall", masukan, pilihan),
  daftar_aturan: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_aturan", masukan, pilihan),
  uji_aturan: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_aturan", masukan, pilihan),
  hapus_aturan: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_aturan", masukan, pilihan)
});
export default plugin;

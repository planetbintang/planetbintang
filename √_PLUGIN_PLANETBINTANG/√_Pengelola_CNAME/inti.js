import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_12_pengelola_cname",
  "nama": "√ Pengelola CNAME",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_cname",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_cname",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_cname",
      "metode": "PUT",
      "izin": "kelola"
    },
    {
      "nama": "hapus_cname",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_12_pengelola_cname",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_cname: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_cname", masukan, pilihan),
  daftar_cname: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_cname", masukan, pilihan),
  ubah_cname: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_cname", masukan, pilihan),
  hapus_cname: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_cname", masukan, pilihan)
});
export default plugin;

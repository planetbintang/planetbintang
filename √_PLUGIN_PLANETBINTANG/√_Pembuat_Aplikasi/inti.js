import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_28_pembuat_aplikasi",
  "nama": "√ Pembangun aplikasi",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "pembangunan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_aplikasi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_aplikasi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "bangun_aplikasi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "hapus_aplikasi",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_28_pembuat_aplikasi",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_aplikasi: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_aplikasi", masukan, pilihan),
  daftar_aplikasi: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_aplikasi", masukan, pilihan),
  bangun_aplikasi: (masukan = {}, pilihan = {}) => gerbang.kirim("bangun_aplikasi", masukan, pilihan),
  hapus_aplikasi: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_aplikasi", masukan, pilihan)
});
export default plugin;

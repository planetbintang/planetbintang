import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_43_mesin_peramban",
  "nama": "√ Mesin peramban",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "peramban",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_sesi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_sesi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "buka_halaman",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "tutup_sesi",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_43_mesin_peramban",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_sesi: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_sesi", masukan, pilihan),
  daftar_sesi: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_sesi", masukan, pilihan),
  buka_halaman: (masukan = {}, pilihan = {}) => gerbang.kirim("buka_halaman", masukan, pilihan),
  tutup_sesi: (masukan = {}, pilihan = {}) => gerbang.kirim("tutup_sesi", masukan, pilihan)
});
export default plugin;

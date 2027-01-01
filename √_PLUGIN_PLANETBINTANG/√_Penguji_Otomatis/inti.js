import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_40_penguji_otomatis",
  "nama": "√ Penguji otomatis",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "pengujian",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_skenario_uji",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_skenario",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "jalankan_pengujian",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "ambil_laporan",
      "metode": "GET",
      "izin": "baca"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_40_penguji_otomatis",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_skenario_uji: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_skenario_uji", masukan, pilihan),
  daftar_skenario: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_skenario", masukan, pilihan),
  jalankan_pengujian: (masukan = {}, pilihan = {}) => gerbang.kirim("jalankan_pengujian", masukan, pilihan),
  ambil_laporan: (masukan = {}, pilihan = {}) => gerbang.kirim("ambil_laporan", masukan, pilihan)
});
export default plugin;

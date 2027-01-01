import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_04_penyimpanan_awan",
  "nama": "√ Penyimpanan awan",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "penyimpanan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "hubungkan_penyimpanan",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_objek",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ambil_objek",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "hapus_objek",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_04_penyimpanan_awan",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  hubungkan_penyimpanan: (masukan = {}, pilihan = {}) => gerbang.kirim("hubungkan_penyimpanan", masukan, pilihan),
  daftar_objek: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_objek", masukan, pilihan),
  ambil_objek: (masukan = {}, pilihan = {}) => gerbang.kirim("ambil_objek", masukan, pilihan),
  hapus_objek: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_objek", masukan, pilihan)
});
export default plugin;

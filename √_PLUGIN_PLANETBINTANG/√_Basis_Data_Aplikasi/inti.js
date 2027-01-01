import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_31_basis_data_aplikasi",
  "nama": "√ Basis data aplikasi",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "data",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "hubungkan_basis_data",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_koneksi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "uji_koneksi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "putuskan_koneksi",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_31_basis_data_aplikasi",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  hubungkan_basis_data: (masukan = {}, pilihan = {}) => gerbang.kirim("hubungkan_basis_data", masukan, pilihan),
  daftar_koneksi: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_koneksi", masukan, pilihan),
  uji_koneksi: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_koneksi", masukan, pilihan),
  putuskan_koneksi: (masukan = {}, pilihan = {}) => gerbang.kirim("putuskan_koneksi", masukan, pilihan)
});
export default plugin;

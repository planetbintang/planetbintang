import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_03_basis_data",
  "nama": "√ Basis data",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "data",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_basis_data",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_basis_data",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "jalankan_kueri",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "hapus_basis_data",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_03_basis_data",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_basis_data: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_basis_data", masukan, pilihan),
  daftar_basis_data: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_basis_data", masukan, pilihan),
  jalankan_kueri: (masukan = {}, pilihan = {}) => gerbang.kirim("jalankan_kueri", masukan, pilihan),
  hapus_basis_data: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_basis_data", masukan, pilihan)
});
export default plugin;

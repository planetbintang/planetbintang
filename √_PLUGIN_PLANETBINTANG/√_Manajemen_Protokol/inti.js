import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_19_manajemen_protokol",
  "nama": "√ Manajemen protokol",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "protokol",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "daftarkan_protokol",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_protokol",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "validasi_uri",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_rute_protokol",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_19_manajemen_protokol",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  daftarkan_protokol: (masukan = {}, pilihan = {}) => gerbang.kirim("daftarkan_protokol", masukan, pilihan),
  daftar_protokol: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_protokol", masukan, pilihan),
  validasi_uri: (masukan = {}, pilihan = {}) => gerbang.kirim("validasi_uri", masukan, pilihan),
  ubah_rute_protokol: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_rute_protokol", masukan, pilihan)
});
export default plugin;

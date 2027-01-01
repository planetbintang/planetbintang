import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_36_pengelola_berkas_kode",
  "nama": "√ Pengelola berkas kode",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "kode",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_berkas_kode",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_berkas_kode",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "baca_berkas_kode",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_berkas_kode",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_36_pengelola_berkas_kode",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_berkas_kode: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_berkas_kode", masukan, pilihan),
  daftar_berkas_kode: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_berkas_kode", masukan, pilihan),
  baca_berkas_kode: (masukan = {}, pilihan = {}) => gerbang.kirim("baca_berkas_kode", masukan, pilihan),
  ubah_berkas_kode: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_berkas_kode", masukan, pilihan)
});
export default plugin;

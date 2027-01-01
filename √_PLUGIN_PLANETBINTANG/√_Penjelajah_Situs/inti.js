import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_44_penjelajah_situs",
  "nama": "√ Penjelajah website",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "peramban",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "jelajahi_situs",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "ambil_metadata",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "periksa_tautan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "akhiri_jelajah",
      "metode": "POST",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_44_penjelajah_situs",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  jelajahi_situs: (masukan = {}, pilihan = {}) => gerbang.kirim("jelajahi_situs", masukan, pilihan),
  ambil_metadata: (masukan = {}, pilihan = {}) => gerbang.kirim("ambil_metadata", masukan, pilihan),
  periksa_tautan: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_tautan", masukan, pilihan),
  akhiri_jelajah: (masukan = {}, pilihan = {}) => gerbang.kirim("akhiri_jelajah", masukan, pilihan)
});
export default plugin;

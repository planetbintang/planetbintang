import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_49_pemantau_jaringan",
  "nama": "√ Pemantau jaringan",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "pemantauan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "mulai_pemantauan",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "status_jaringan",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ambil_metrik",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "hentikan_pemantauan",
      "metode": "POST",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_49_pemantau_jaringan",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  mulai_pemantauan: (masukan = {}, pilihan = {}) => gerbang.kirim("mulai_pemantauan", masukan, pilihan),
  status_jaringan: (masukan = {}, pilihan = {}) => gerbang.kirim("status_jaringan", masukan, pilihan),
  ambil_metrik: (masukan = {}, pilihan = {}) => gerbang.kirim("ambil_metrik", masukan, pilihan),
  hentikan_pemantauan: (masukan = {}, pilihan = {}) => gerbang.kirim("hentikan_pemantauan", masukan, pilihan)
});
export default plugin;

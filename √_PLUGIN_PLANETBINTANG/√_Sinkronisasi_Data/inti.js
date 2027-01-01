import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_05_sinkronisasi_data",
  "nama": "√ Sinkronisasi data",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "data",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "mulai_sinkronisasi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "status_sinkronisasi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "hentikan_sinkronisasi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "ulang_sinkronisasi",
      "metode": "POST",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_05_sinkronisasi_data",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  mulai_sinkronisasi: (masukan = {}, pilihan = {}) => gerbang.kirim("mulai_sinkronisasi", masukan, pilihan),
  status_sinkronisasi: (masukan = {}, pilihan = {}) => gerbang.kirim("status_sinkronisasi", masukan, pilihan),
  hentikan_sinkronisasi: (masukan = {}, pilihan = {}) => gerbang.kirim("hentikan_sinkronisasi", masukan, pilihan),
  ulang_sinkronisasi: (masukan = {}, pilihan = {}) => gerbang.kirim("ulang_sinkronisasi", masukan, pilihan)
});
export default plugin;

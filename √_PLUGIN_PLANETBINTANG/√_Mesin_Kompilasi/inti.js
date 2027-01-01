import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_39_mesin_kompilasi",
  "nama": "√ Mesin kompilasi",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "pembangunan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_tugas_kompilasi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_tugas",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "kompilasi",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "ambil_hasil",
      "metode": "GET",
      "izin": "baca"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_39_mesin_kompilasi",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_tugas_kompilasi: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_tugas_kompilasi", masukan, pilihan),
  daftar_tugas: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_tugas", masukan, pilihan),
  kompilasi: (masukan = {}, pilihan = {}) => gerbang.kirim("kompilasi", masukan, pilihan),
  ambil_hasil: (masukan = {}, pilihan = {}) => gerbang.kirim("ambil_hasil", masukan, pilihan)
});
export default plugin;

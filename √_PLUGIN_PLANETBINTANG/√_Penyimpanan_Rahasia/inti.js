import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_08_penyimpanan_rahasia",
  "nama": "√ Penyimpanan rahasia",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "keamanan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "simpan_rahasia",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_nama_rahasia",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ambil_rahasia",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "hapus_rahasia",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_08_penyimpanan_rahasia",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  simpan_rahasia: (masukan = {}, pilihan = {}) => gerbang.kirim("simpan_rahasia", masukan, pilihan),
  daftar_nama_rahasia: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_nama_rahasia", masukan, pilihan),
  ambil_rahasia: (masukan = {}, pilihan = {}) => gerbang.kirim("ambil_rahasia", masukan, pilihan),
  hapus_rahasia: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_rahasia", masukan, pilihan)
});
export default plugin;

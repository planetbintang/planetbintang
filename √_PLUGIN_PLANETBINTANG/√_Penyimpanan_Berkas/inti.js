import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_02_penyimpanan_berkas",
  "nama": "√ Penyimpanan berkas",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "penyimpanan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "unggah_berkas",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_berkas",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "unduh_berkas",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "hapus_berkas",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_02_penyimpanan_berkas",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  unggah_berkas: (masukan = {}, pilihan = {}) => gerbang.kirim("unggah_berkas", masukan, pilihan),
  daftar_berkas: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_berkas", masukan, pilihan),
  unduh_berkas: (masukan = {}, pilihan = {}) => gerbang.kirim("unduh_berkas", masukan, pilihan),
  hapus_berkas: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_berkas", masukan, pilihan)
});
export default plugin;

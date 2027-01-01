import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_35_editor_kode",
  "nama": "√ Editor kode",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "kode",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "baca_kode",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "simpan_kode",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "ubah_kode",
      "metode": "PUT",
      "izin": "kelola"
    },
    {
      "nama": "bandingkan_kode",
      "metode": "POST",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_35_editor_kode",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  baca_kode: (masukan = {}, pilihan = {}) => gerbang.kirim("baca_kode", masukan, pilihan),
  simpan_kode: (masukan = {}, pilihan = {}) => gerbang.kirim("simpan_kode", masukan, pilihan),
  ubah_kode: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_kode", masukan, pilihan),
  bandingkan_kode: (masukan = {}, pilihan = {}) => gerbang.kirim("bandingkan_kode", masukan, pilihan)
});
export default plugin;

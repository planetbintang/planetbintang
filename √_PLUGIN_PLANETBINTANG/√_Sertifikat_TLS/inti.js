import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_18_sertifikat_tls",
  "nama": "√ Sertifikat TLS dan HTTPS",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "keamanan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_permintaan_sertifikat",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_sertifikat",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "periksa_sertifikat",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "perbarui_sertifikat",
      "metode": "PUT",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_18_sertifikat_tls",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_permintaan_sertifikat: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_permintaan_sertifikat", masukan, pilihan),
  daftar_sertifikat: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_sertifikat", masukan, pilihan),
  periksa_sertifikat: (masukan = {}, pilihan = {}) => gerbang.kirim("periksa_sertifikat", masukan, pilihan),
  perbarui_sertifikat: (masukan = {}, pilihan = {}) => gerbang.kirim("perbarui_sertifikat", masukan, pilihan)
});
export default plugin;

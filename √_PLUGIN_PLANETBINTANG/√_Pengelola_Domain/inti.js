import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_09_pengelola_domain",
  "nama": "√ Pengelola domain",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "domain",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "daftarkan_domain",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_domain",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "perbarui_domain",
      "metode": "PUT",
      "izin": "kelola"
    },
    {
      "nama": "hapus_domain",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_09_pengelola_domain",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  daftarkan_domain: (masukan = {}, pilihan = {}) => gerbang.kirim("daftarkan_domain", masukan, pilihan),
  daftar_domain: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_domain", masukan, pilihan),
  perbarui_domain: (masukan = {}, pilihan = {}) => gerbang.kirim("perbarui_domain", masukan, pilihan),
  hapus_domain: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_domain", masukan, pilihan)
});
export default plugin;

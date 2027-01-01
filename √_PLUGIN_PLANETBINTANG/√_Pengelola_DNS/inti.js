import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_11_pengelola_dns",
  "nama": "√ Pengelola DNS",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_zona_dns",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_rekaman_dns",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "ubah_rekaman_dns",
      "metode": "PUT",
      "izin": "kelola"
    },
    {
      "nama": "hapus_rekaman_dns",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_11_pengelola_dns",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_zona_dns: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_zona_dns", masukan, pilihan),
  daftar_rekaman_dns: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_rekaman_dns", masukan, pilihan),
  ubah_rekaman_dns: (masukan = {}, pilihan = {}) => gerbang.kirim("ubah_rekaman_dns", masukan, pilihan),
  hapus_rekaman_dns: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus_rekaman_dns", masukan, pilihan)
});
export default plugin;

import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_47_pengelola_vpn",
  "nama": "√ Pengelola VPN",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "buat_koneksi_vpn",
      "metode": "POST",
      "izin": "kelola"
    },
    {
      "nama": "daftar_koneksi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "uji_koneksi",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "putuskan_vpn",
      "metode": "DELETE",
      "izin": "kelola"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_47_pengelola_vpn",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_koneksi_vpn: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_koneksi_vpn", masukan, pilihan),
  daftar_koneksi: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_koneksi", masukan, pilihan),
  uji_koneksi: (masukan = {}, pilihan = {}) => gerbang.kirim("uji_koneksi", masukan, pilihan),
  putuskan_vpn: (masukan = {}, pilihan = {}) => gerbang.kirim("putuskan_vpn", masukan, pilihan)
});
export default plugin;

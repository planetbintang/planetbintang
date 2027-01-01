import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_13_pengelola_alamat_ip",
  "nama": "√ Pengelola alamat IP",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "jaringan",
  "izin": [
    "baca",
    "kelola"
  ],
  "operasi": [
    {
      "nama": "validasi_ipv4",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "validasi_ipv6",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "hitung_subnet",
      "metode": "GET",
      "izin": "baca"
    },
    {
      "nama": "daftar_alamat_ip",
      "metode": "GET",
      "izin": "baca"
    }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_13_pengelola_alamat_ip",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  validasi_ipv4: (masukan = {}, pilihan = {}) => gerbang.kirim("validasi_ipv4", masukan, pilihan),
  validasi_ipv6: (masukan = {}, pilihan = {}) => gerbang.kirim("validasi_ipv6", masukan, pilihan),
  hitung_subnet: (masukan = {}, pilihan = {}) => gerbang.kirim("hitung_subnet", masukan, pilihan),
  daftar_alamat_ip: (masukan = {}, pilihan = {}) => gerbang.kirim("daftar_alamat_ip", masukan, pilihan)
});
export default plugin;

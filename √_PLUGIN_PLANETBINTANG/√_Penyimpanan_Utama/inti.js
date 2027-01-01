import { buatKlienPlugin } from "../klien_gerbang.js";

const pengaturan = {
  "id": "plugin_01_penyimpanan_utama",
  "nama": "√ Penyimpanan utama",
  "versi": "1.1.0",
  "aktif": true,
  "kelompok": "penyimpanan",
  "izin": ["baca", "kelola"],
  "operasi": [
    { "nama": "buat_bak", "metode": "POST", "izin": "kelola" },
    { "nama": "simpan", "metode": "POST", "izin": "kelola" },
    { "nama": "ambil", "metode": "GET", "izin": "baca" },
    { "nama": "hapus", "metode": "DELETE", "izin": "kelola" }
  ],
  "titik_api": "/api/planetbintang/plugin/plugin_01_penyimpanan_utama",
  "timeout_ms": 15000,
  "perlu_backend": true,
  "rahasia_di_sisi_klien": false
};
const gerbang = buatKlienPlugin(pengaturan);
export const plugin = Object.freeze({
  pengaturan,
  periksaKesehatan: () => gerbang.periksaKesehatan(),
  buat_bak: (masukan = {}, pilihan = {}) => gerbang.kirim("buat_bak", masukan, pilihan),
  simpan: (masukan = {}, pilihan = {}) => gerbang.kirim("simpan", masukan, pilihan),
  ambil: (masukan = {}, pilihan = {}) => gerbang.kirim("ambil", masukan, pilihan),
  hapus: (masukan = {}, pilihan = {}) => gerbang.kirim("hapus", masukan, pilihan)
});
export default plugin;

# Kontrak gerbang API plugin PlanetBintang

## Tujuan

Dokumen ini menetapkan kontrak minimum untuk menghubungkan 50 plugin pada cabang `io` ke layanan server. Gerbang bersama berada pada awalan `/api/planetbintang/plugin/`. Berkas klien tidak boleh menyimpan token penyedia DNS, domain, awan, VPN, peladen, atau layanan eksternal.

## Bentuk alamat

Setiap plugin memiliki alamat dasar sesuai identitasnya, misalnya:

- `/api/planetbintang/plugin/plugin_11_pengelola_dns/status`
- `/api/planetbintang/plugin/plugin_11_pengelola_dns/daftar_rekaman_dns`
- `/api/planetbintang/plugin/plugin_11_pengelola_dns/buat_zona_dns`

Jawaban harus berupa JSON. Kesalahan menggunakan bentuk `{"pesan":"...","kode":"..."}` dengan kode status HTTP yang sesuai.

## Metode HTTP

- GET hanya untuk membaca, memeriksa, mencari, dan membuat pratinjau. Masukan GET dikirim sebagai parameter kueri.
- POST untuk membuat sumber daya atau menjalankan tindakan.
- PUT atau PATCH untuk mengubah sumber daya.
- DELETE untuk menghapus sumber daya.
- Jangan pernah menjalankan perubahan infrastruktur melalui GET.

## Pengamanan wajib pada server

1. Autentikasi sesi pengguna pada setiap permintaan.
2. Otorisasi berdasarkan identitas pengguna, peran, izin plugin, dan izin operasi.
3. Perlindungan CSRF untuk sesi berbasis kuki.
4. Pembatasan laju permintaan dan ukuran muatan.
5. Validasi ulang seluruh masukan di server; validasi peramban bukan batas keamanan.
6. Catatan audit berisi pengguna, plugin, operasi, waktu, hasil, dan ID permintaan tanpa merekam rahasia.
7. Kunci idempotensi untuk operasi yang dapat menggandakan perubahan.
8. Rahasia penyedia disimpan pada penyimpanan rahasia server dan tidak dikirim kembali ke peramban.
9. Daftar izin tujuan jaringan untuk mencegah SSRF; jangan menerima URL tujuan arbitrer.
10. Perubahan DNS, domain, alamat IP, port, firewall, sertifikat, dan terowongan harus meminta persetujuan eksplisit dan menyediakan pratinjau perubahan.
11. Terapkan batas waktu, pembatalan, percobaan ulang terbatas, serta penanganan kegagalan penyedia.
12. Pisahkan lingkungan uji dan produksi; operasi produksi harus tercatat dan dapat ditelusuri.

## Kontrak pemeriksaan kesehatan

Setiap alamat dasar plugin menyediakan `GET /status`. Jawaban minimal:

```json
{
  "status": "siap",
  "plugin": "plugin_11_pengelola_dns",
  "versi": "1.1.0",
  "backend": "tersambung",
  "waktu": "2026-12-28T00:00:00Z"
}
```

Status tersebut harus menggambarkan pemeriksaan backend sebenarnya, bukan nilai tetap dari peramban.

## Siklus operasi DNS

- `buat_zona_dns`: POST, izin `kelola`.
- `daftar_rekaman_dns`: GET, izin `baca`.
- `ubah_rekaman_dns`: PUT, izin `kelola`.
- `hapus_rekaman_dns`: DELETE, izin `kelola`.

Server wajib memeriksa kepemilikan zona, penyedia DNS yang terhubung, nilai rekaman, TTL, konflik, dan persetujuan sebelum menerapkan perubahan.

## Status penerapan

Klien bersama dan kontrak ini menyiapkan integrasi sisi peramban. Operasi nyata belum aktif sampai rute backend diimplementasikan pada lingkungan server, autentikasi dan penyedia eksternal dikonfigurasi, serta pengujian integrasi berhasil. Repositori Pages yang hanya menyajikan berkas statis tidak dapat menjalankan operasi DNS atau server secara mandiri.

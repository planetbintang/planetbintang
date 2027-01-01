# Kontrak Layanan Pengelola Ranah PUTIHBIRU

## Tujuan

Dokumen ini menetapkan antarmuka antara halaman pengelola ranah pada repositori PlanetBintang dan layanan layanan belakang yang dikelola secara terpisah. Halaman statis tidak menjadi peladen DNS, tidak menyimpan rahasia peladen, dan tidak dapat mengaktifkan zona publik dengan sendirinya.

## Asal layanan

- Semua komunikasi produksi wajib menggunakan HTTPS.
- Alamat dasar API diatur oleh administrator pada halaman pengelola ranah.
- Token dikirim melalui tajuk `Authorization: Bearer`.
- Token tidak boleh ditanam pada berkas HTML, JavaScript, repositori, atau cadangan JSON.
- Peladen wajib memeriksa identitas, hak akses, asal permintaan, batas ukuran isi, dan validitas setiap bidang.
- Peladen wajib menerapkan pembatasan laju permintaan dan pencatatan audit.

## Pemeriksaan kesehatan

**Permintaan:** `GET /api/kesehatan`

Respons berhasil:

```json
{
  "status": "siap",
  "nama_layanan": "PlanetBintang API Ranah",
  "versi_kontrak": 1,
  "waktu": "2026-12-23T00:00:00.000Z"
}
```

Endpoint ini tidak boleh mengembalikan token, kata sandi, konfigurasi rahasia, atau rincian infrastruktur internal.

## Membaca inventaris

**Permintaan:** `GET /api/v1/domain`

Respons berhasil:

```json
{
  "versi": 1,
  "zona": "putihbiru",
  "domain": [
    {
      "id": "identitas-domain",
      "nama": "planetbintang",
      "pemilik": "PlanetBintang",
      "keterangan": "Domain utama internal",
      "dibuat": "2026-12-23T00:00:00.000Z",
      "diperbarui": "2026-12-23T00:00:00.000Z",
      "subdomain": [
        {
          "id": "identitas-subdomain",
          "nama": "api",
          "jenis": "Antarmuka layanan",
          "keterangan": "Gerbang layanan",
          "dibuat": "2026-12-23T00:00:00.000Z"
        }
      ]
    }
  ],
  "dns": [
    {
      "id": "identitas-rekaman",
      "nama": "api.planetbintang.putihbiru",
      "tipe": "A",
      "nilai": "192.0.2.10",
      "ttl": 3600,
      "dibuat": "2026-12-23T00:00:00.000Z"
    }
  ]
}
```

## Menyimpan inventaris

**Permintaan:** `PUT /api/v1/domain`

Isi permintaan:

```json
{
  "versi": 1,
  "zona": "putihbiru",
  "domain": [],
  "dns": [],
  "permintaan_dibuat": "2026-12-23T00:00:00.000Z"
}
```

Peladen wajib memvalidasi seluruh inventaris sebelum transaksi dimulai. Penyimpanan harus bersifat atomik: seluruh perubahan berhasil atau tidak ada perubahan yang diterapkan. Peladen tidak boleh mengubah DNS otoritatif hanya karena menerima inventaris. Penerapan DNS memerlukan proses persetujuan dan hak pengelola zona tersendiri.

Respons berhasil:

```json
{
  "status": "diterima",
  "pesan": "Inventaris domain berhasil disimpan.",
  "versi_data": 1,
  "waktu": "2026-12-23T00:00:00.000Z"
}
```

## Validasi domain dan subdomain

- Nama terdiri dari 1 sampai 48 karakter.
- Karakter yang diizinkan adalah huruf ASCII kecil, angka, dan tanda hubung di tengah nama.
- Nama tidak boleh diawali atau diakhiri tanda hubung.
- Tanda hubung berurutan ditolak.
- Nama domain dalam inventaris harus unik.
- Nama subdomain harus unik dalam ranah induknya.
- Nama lengkap tidak boleh melampaui batas panjang nama DNS.
- Zona `.putihbiru` merupakan zona internal yang dikelola secara khusus sampai delegasi publiknya sah.

## Validasi rekaman DNS

- A: alamat IPv4 yang sah.
- AAAA: alamat IPv6 yang sah; pemeriksaan peladen harus menggunakan pustaka pengurai alamat IP yang benar.
- CNAME: nama tujuan DNS yang sah; pemilik nama tidak boleh memiliki rekaman lain yang bertentangan menurut aturan DNS.
- TXT: teks tanpa karakter baris baru, dengan batas ukuran sesuai kebijakan peladen.
- TTL: bilangan bulat 60 sampai 86400 detik.
- Duplikasi pasangan nama dan jenis harus ditolak atau ditangani melalui operasi pembaruan eksplisit.
- Peladen harus memeriksa konflik CNAME dan rekaman lain pada nama yang sama.

## Struktur penyimpanan yang disarankan

### Tabel domain

- `id`: kunci utama.
- `nama`: nama domain unik dalam zona.
- `pemilik`: identitas pemilik atau unit layanan.
- `keterangan`: uraian fungsi.
- `dibuat` dan `diperbarui`: waktu UTC.
- `status`: rancangan, ditinjau, disetujui, aktif, ditangguhkan.

### Tabel subdomain

- `id`: kunci utama.
- `domain_id`: relasi ke tabel domain.
- `nama`: label subdomain.
- `jenis`: kelompok layanan.
- `keterangan`: uraian fungsi.
- `status`: rancangan, disetujui, aktif, atau ditangguhkan.

### Tabel rekaman DNS

- `id`: kunci utama.
- `nama`: nama host lengkap.
- `tipe`: A, AAAA, CNAME, atau TXT.
- `nilai`: isi rekaman.
- `ttl`: waktu hidup rekaman.
- `status`: rancangan, menunggu persetujuan, diterapkan, gagal, atau dinonaktifkan.
- `dibuat` dan `diperbarui`: waktu UTC.

### Tabel audit

- `id`: kunci utama.
- `aktor_id`: identitas pengguna yang melakukan tindakan.
- `aksi`: tindakan yang dilakukan.
- `objek`: jenis dan identitas data.
- `hasil`: berhasil atau gagal.
- `waktu`: waktu UTC.
- `alamat_sumber`: dicatat sesuai kebijakan privasi dan retensi.

## Kode respons

- 200: permintaan berhasil.
- 400: isi permintaan tidak sah.
- 401: token tidak ada atau tidak sah.
- 403: pengguna tidak memiliki hak.
- 409: konflik nama atau versi data.
- 413: ukuran permintaan melewati batas.
- 422: data gagal validasi.
- 429: batas permintaan tercapai.
- 500: kesalahan internal tanpa membocorkan rincian rahasia.

Respons kesalahan menggunakan bentuk:

```json
{
  "status": "gagal",
  "kode": "DATA_TIDAK_SAH",
  "pesan": "Satu atau lebih bidang tidak memenuhi aturan.",
  "rincian": []
}
```

## Persyaratan keamanan

- Terapkan autentikasi dan otorisasi pada setiap titik akhir layanan inventaris.
- Gunakan peran terpisah untuk pembaca, pengelola ranah, peninjau DNS, dan pengelola zona.
- Simpan rahasia pada pengelola rahasia peladen, bukan pada repositori.
- Terapkan pembatasan ukuran permintaan dan validasi skema di sisi peladen.
- Gunakan transaksi basis data dan kendali versi untuk mencegah penimpaan perubahan bersamaan.
- Catat perubahan administratif pada audit yang tidak dapat diubah oleh pengguna biasa.
- Terapkan pencadangan terenkripsi dan uji pemulihan berkala.
- Jangan menampilkan isi token, rahasia, atau data pribadi yang tidak diperlukan pada log.
- Terapkan kebijakan CORS dengan daftar asal yang diizinkan secara eksplisit.

## Alur penerapan DNS

1. Pengguna membuat rancangan domain atau rekaman.
2. Peladen memvalidasi kepemilikan dan hak akses.
3. Peninjau memeriksa konflik, tujuan host, dan kebijakan zona.
4. Administrator zona menyetujui penerapan.
5. Pengelola DNS menerapkan perubahan melalui penyedia otoritatif.
6. Sistem memeriksa hasil resolusi dan menyimpan status penerapan.
7. Jika gagal, sistem mencatat sebab dan menyediakan proses pemulihan.

## Batas implementasi saat ini

Halaman `pengelola_domain.html` menyediakan pengaturan alamat API, uji kesehatan, pengambilan inventaris, dan pengiriman inventaris. Fungsi tersebut baru dapat digunakan apabila layanan belakang telah dibangun sesuai kontrak ini. Dokumen ini tidak menyatakan bahwa layanan belakang, basis data, delegasi zona, atau DNS publik telah tersedia.

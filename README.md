# √ Pusat Repositori PLANETBINTANG

Repositori ini menjadi pusat identitas sistem inti dengan simbol √ dan simbol _ sebagai penanda rangkaian teks pada satu garis yang sama, alias pusat, serta pemisah kata.

## Standar aktif
- √ adalah identitas sistem inti.
- _ menandai teks-teks yang dirangkai pada satu garis yang sama; simbol ini juga menjadi alias akar repositori dan pemisah kata.
- _/ adalah notasi alias internal untuk akar repositori; alamat web tetap memakai /.
- Penamaan baru menggunakan awalan √ dan pemisah _.
- Nama lama yang memakai tanda hubung dipertahankan sampai dependensi dan tautannya diperiksa.

## Tampilan utama
Buka index.html untuk menggunakan pemeriksaan pola penamaan dan pemetaan alias.

## Batas perubahan
Pusat ini tidak mengganti nama berkas lama secara massal. Perubahan massal dapat memutus tautan, impor, dan rujukan. Migrasi dilakukan setelah pemeriksaan dependensi.

## Direktori nama yang terhubung
Semua nama aktif yang menggunakan garis bawah (`_`) didaftarkan sebagai satu rangkaian navigasi:
- Folder `√_Sistem_Inti/`: [buka folder](https://github.com/planetbintang/_/tree/io/√_Sistem_Inti).
- Berkas `standar_identitas_alias.md`: [buka standar](√_Sistem_Inti/standar_identitas_alias.md).
- Berkas `pusat_pembangunan.html`: [buka pusat pembangunan](√_Sistem_Inti/pusat_pembangunan.html).
- Berkas `dokumentasi_pusat_pembangunan.md`: [buka dokumentasi](√_Sistem_Inti/dokumentasi_pusat_pembangunan.md).

Direktori ini menjadi peta rujukan nama. Tautan menunjuk lokasi sebenarnya; nama dan jalur fisik tidak diubah.


---

## √</planetbintang>.@reber:_'perintah' — Pusat FILEMANAJER

> Katalog operasional dan pintu masuk untuk repositori planetbintang. Bagian ini bersifat dokumentasi dan templat; jalankan perintah hanya pada lingkungan yang Anda kendalikan.

### Launcher repositori

- [Buka seluruh repositori planetbintang](https://github.com/planetbintang?tab=repositories)
- [Cari kode dan berkas](https://github.com/search?q=org%3Aplanetbintang&type=code)
- [Pusat FILEMANAJER](https://github.com/planetbintang/planetbintang.pb)
- [GitHub Pages dan pengaturan publikasi](https://docs.github.com/pages)

### Katalog sistem

| Komponen | Fungsi |
|---|---|
| HTML | Struktur halaman, panel, menu, dan tampilan launcher |
| CSS | Tata letak, pola garis, bentuk, warna, dan tampilan responsif |
| JavaScript | Navigasi antarmuka, pencarian lokal, dan pemantauan tampilan |
| Domain | Nama host publik; gunakan domain yang telah dimiliki dan diverifikasi |
| Server | Lingkungan layanan sisi server; tidak disediakan oleh README |
| Shell | Perintah administrasi yang dijalankan manual pada terminal tepercaya |
| Hosting | GitHub Pages untuk konten statis atau penyedia hosting server terpisah |
| Runtime | Browser untuk Pages; runtime server hanya pada host yang mendukungnya |
| Monitoring | Pemeriksaan ketersediaan, log, status publikasi, dan kesehatan layanan |
| Proses | Rencana rilis, pemeriksaan, sinkronisasi, dan pemulihan |

### Templat launcher HTML

Simpan sebagai berkas halaman tersendiri, misalnya `PB_LAUNCER_UTAMA.html`. README tidak mengeksekusi kode ini.

```html
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>FILEMANAJER planetbintang</title>
  <style>
    :root { color-scheme: dark; font-family: system-ui, sans-serif; }
    body { margin: 0; padding: 2rem; background: #101522; color: #edf2ff; }
    main { max-width: 900px; margin: auto; }
    a { color: #8fc7ff; }
    .panel { border: 1px solid #53617b; border-radius: 14px; padding: 1rem; }
    nav { display: flex; flex-wrap: wrap; gap: 1rem; }
  </style>
</head>
<body>
  <main>
    <h1>√ FILEMANAJER planetbintang</h1>
    <p>Pusat navigasi repositori dan katalog sistem.</p>
    <section class="panel">
      <nav>
        <a href="https://github.com/planetbintang?tab=repositories">Repositori</a>
        <a href="https://github.com/planetbintang/planetbintang.pb">Pusat sistem</a>
        <a href="https://github.com/search?q=user%3Aplanetbintang&type=code">Pencarian kode</a>
      </nav>
    </section>
    <p id="status" role="status">Status: antarmuka siap.</p>
  </main>
  <script>
    "use strict";
    const statusPanel = document.getElementById("status");
    statusPanel.textContent = "Status: launcher berjalan di peramban.";
  </script>
</body>
</html>
```

### Shell operasional

Jalankan manual dari terminal tepercaya. Ganti nilai contoh sesuai repositori dan cabang yang benar.

```sh
#!/bin/sh
set -eu
AKAR_REPOSITORI="planetbintang"
NAMA_REPOSITORI="GANTI_NAMA_REPOSITORI"
CABANG="GANTI_CABANG"
printf '%s\\n' "√ Pemeriksaan repositori: $AKAR_REPOSITORI/$NAMA_REPOSITORI"
git status --short
git branch --show-current
git remote -v
printf '%s\\n' "Periksa perubahan sebelum melakukan commit atau push."
```

### Domain, server, hosting, dan runtime

1. Pastikan domain dimiliki, DNS dikelola, dan HTTPS aktif sebelum publikasi.
2. Atur sumber publikasi pada pengaturan GitHub Pages repositori yang bersangkutan.
3. Gunakan GitHub Pages hanya untuk HTML, CSS, JavaScript sisi klien, dan aset statis.
4. Tempatkan API, basis data, proses latar, dan shell server pada layanan server terpisah yang mendukungnya.
5. Simpan rahasia sebagai pengaturan rahasia penyedia layanan; jangan menaruh token, kata sandi, atau kunci privat di README maupun kode publik.

### Monitoring dan proses kerja

- [ ] Periksa cabang utama dan status perubahan.
- [ ] Periksa tautan launcher, aset, dan konsol peramban.
- [ ] Periksa status GitHub Pages dan domain khusus.
- [ ] Pantau ketersediaan host server melalui layanan monitoring.
- [ ] Tinjau log runtime dan catat kegagalan.
- [ ] Uji pemulihan sebelum rilis.
- [ ] Catat tanggal, perubahan, dan hasil pemeriksaan.

### Pola integrasi aman

Pertahankan berkas dan riwayat yang sudah ada. Tinjau perbedaan sebelum menulis, gunakan perubahan tambahan yang terukur, dan jangan menimpa konfigurasi proyek. Sinkronisasi lintas repositori harus memakai akses resmi, izin minimum, serta pemeriksaan hasil pada setiap repositori.

**Batas eksekusi:** README adalah dokumen. Tautan launcher dapat dibuka, tetapi perintah shell, server, monitoring, dan sinkronisasi tidak berjalan otomatis hanya karena dicantumkan di sini.

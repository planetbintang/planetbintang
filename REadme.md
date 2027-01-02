# √OS · |√| — PLANETBINTANG

Repositori utama dan pusat dokumentasi sistem Planetbintang.

<p align="center">
  <a href="https://planetbintang.github.io/planetbintang/"><b>BUKA √OS LIVE</b></a>
  ·
  <a href="https://github.com/planetbintang/planetbintang/tree/io"><b>JELAJAHI ROOT</b></a>
  ·
  <a href="https://planetbintang.github.io/planetbintang/JELAJAH_FOLDER.html"><b>JELAJAH FOLDER</b></a>
</p>

## Informasi Utama

| Keterangan | Nilai |
|---|---|
| Nama sistem | √OS — Sistem Operasi Planetbintang |
| Inti sistem | |√| |
| Edisi | PEBA |
| Repositori | [planetbintang/planetbintang](https://github.com/planetbintang/planetbintang) |
| Branch | `io` |
| Situs GitHub Pages | https://planetbintang.github.io/planetbintang/ |
| Bahasa | Indonesia |

## Hirarki Terpadu |√PLANETBINTANG|

Hirarki ini menggantikan diagram hirarki sebelumnya. Susunannya menggunakan satu pusat induk, jalur awalan, tingkat penghubung, cabang sistem, jalur akhiran, dan sambungan kembali. Semua cabang berada di bawah identitas pusat yang sama.

### Peta induk, awalan, dan akhiran

```text
                         |√AWALAN|
                             |
                             v
                    |√PLANETBINTANG|
                             |
                             v
                         |_.PB/_|
                             |
             +---------------+----------------+
             |               |                |
             v               v                v
       |√KEPEMILIKAN|   |√REPOSITORI|    |√SISTEM|
             |               |                |
             v               v                v
       organisasi       GitHub/planetbintang  √OS / PEBA
       administrator    /repositori/          navigasi
       pengelola        planetbintang/        manajer_file
       pemelihara       ./ (branch io)        terminal
             |               |                |
             +---------------+----------------+
                             |
                             v
                     |√INTEGRASI|
                             |
              +--------------+--------------+
              |              |              |
              v              v              v
        dokumentasi      penyimpanan     layanan_dan
        REadme.md        berkas          pengembangan
        daftar_folder    struktur        modul
        pemetaan         direktori       aplikasi
              |              |              |
              +--------------+--------------+
                             |
                             v
                        |√AKHIRAN|
                             |
                             v
                     |√PLANETBINTANG|
                             |
                             +------> kembali ke |√AWALAN|
                                      sebagai siklus acuan
```

### Susunan tingkat hirarki

| Tingkat | Unsur | Tanggung jawab |
|---|---|---|
| 1 | `|√AWALAN|` | Titik masuk dan penanda awal seluruh jalur. |
| 2 | `|√PLANETBINTANG|` | Identitas induk dan pusat kendali konseptual. |
| 3 | `|_.PB/_|` | Lapisan penghubung seluruh kelompok sistem. |
| 4 | Kepemilikan dan pengelolaan | Organisasi induk, administrator, pengelola tim, dan pemelihara repositori. |
| 5 | Repositori | Pengelompokan GitHub dan repositori utama `planetbintang/planetbintang`. |
| 6 | Sistem | √OS, PEBA, navigasi, manajer file, terminal, dan modul aplikasi. |
| 7 | Integrasi | Hubungan data, dokumentasi, penyimpanan, layanan, dan pengembangan. |
| 8 | Direktori aktif | `./` sebagai penanda root repositori pada branch `io`, bukan folder fisik tambahan. |
| 9 | `|√AKHIRAN|` | Penanda akhir alur yang mengembalikan referensi ke pusat induk. |

### Jalur awalan dan akhiran

```text
AWALAN
|√AWALAN|
   |
   v
|√PLANETBINTANG|
   |
   v
|_.PB/_|
   |
   v
KEPEMILIKAN -> REPOSITORI -> SISTEM
   |              |           |
   +--------------+-----------+
                  |
                  v
              INTEGRASI
                  |
                  v
          DIREKTORI AKTIF ./
                  |
                  v
              |√AKHIRAN|
                  |
                  +----------> |√PLANETBINTANG|
                                  |
                                  +----> |√AWALAN|
```

**Ketentuan hubungan jalur:**
- **Awalan** membuka jalur dari identitas induk; tidak berdiri sebagai repositori atau folder terpisah.
- **Pusat** menjadi induk bagi semua cabang kepemilikan, repositori, sistem, dan integrasi.
- **Cabang** memiliki tingkat dan fungsi masing-masing, tetapi tetap terhubung ke pusat yang sama.
- **Akhiran** menutup satu lintasan dan mengarahkan referensi kembali ke pusat, sehingga jalur dapat ditelusuri berulang.
- **Jalur repositori yang diketahui** adalah `GitHub/planetbintang/repositori/planetbintang/./`, dengan `./` menunjuk root repositori branch `io`.
- Nama kelompok seperti `|√KEPEMILIKAN|`, `|√INTEGRASI|`, dan `|√AKHIRAN|` adalah label struktur konseptual; bukan pernyataan bahwa folder fisiknya telah dibuat.
- Diagram ini menetapkan model navigasi dan hubungan sistem. Keberadaan folder, isi berkas, sinkronisasi, serta pemindahan repositori tetap harus diperiksa pada pohon Git sebelum dinyatakan selesai.

## Fungsi Utama

- **√OS Desktop** — tampilan utama dan peluncur aplikasi sistem.
- **Manajer File** — menelusuri folder dan berkas pada repositori.
- **Jelajah Folder** — membuka struktur direktori secara bertingkat.
- **Sinkronisasi** — membaca struktur repositori untuk memperbarui informasi sistem.
- **Dokumen dan Catatan** — membuat serta menyimpan catatan pada perangkat.
- **Komponen Sistem** — menampilkan modul dan fitur yang tersedia.

## Direktori Angka PB

Direktori angka menggunakan nama baku berikut:

`0_ANGKA_PB` · `1_ANGKA_PB` · `2_ANGKA_PB` · `3_ANGKA_PB` · `4_ANGKA_PB` · `5_ANGKA_PB` · `6_ANGKA_PB` · `7_ANGKA_PB` · `8_ANGKA_PB` · `9_ANGKA_PB`

## Dokumen Penting

- [Daftar Folder](DAFTAR_FOLDER.md) — inventaris struktur folder.
- [Pemetaan Repositori A sampai Z](DAFTAR_PEMETAAN_REPOSITORI_A_Z_PB.md) — rencana lokasi dan status verifikasi repositori.
- [Penjelajah Folder](https://planetbintang.github.io/planetbintang/JELAJAH_FOLDER.html) — tampilan penjelajahan direktori.

## Status Inventaris dan Audit

Dokumen inventaris yang pernah diperiksa menunjukkan angka yang belum konsisten. README terdahulu mencatat 4.669.254 berkas secara rekursif, sedangkan `DAFTAR_FOLDER.md` mencatat 4.650 berkas langsung dan 315 folder tingkat atas. Pemeriksaan pohon Git juga pernah terpotong oleh batas respons.

Karena itu, angka tersebut **bukan hitungan terkini yang telah diverifikasi ulang**. Inventaris perlu dibuat ulang dari satu snapshot commit yang sama sebelum dipakai sebagai statistik resmi.

Audit keaslian produk juga **belum selesai**. Belum tersedia bukti yang cukup untuk menetapkan persentase produk asli atau salinan/tiruan. Duplikasi hash tidak dengan sendirinya membuktikan peniruan. Persentase hanya boleh diterbitkan setelah pemeriksaan kandidat produk, riwayat, lisensi, sumber, dan pembanding selesai.

## Prinsip Pemeliharaan

1. Pertahankan seluruh folder, berkas, dan kode yang sudah ada.
2. Jangan menghapus atau menimpa isi tanpa pemeriksaan dan persetujuan.
3. Catat sumber, lisensi, atribusi, serta riwayat perubahan.
4. Bedakan rencana pemetaan dari pemindahan yang benar-benar telah diverifikasi.
5. Jangan menyatakan statistik atau persentase audit sebagai fakta jika belum didukung bukti.

## Pusat Sistem

`|√PLANETBINTANG|` adalah acuan pusat dokumentasi dan integrasi. Struktur yang ditulis dalam README merupakan peta informasi; dokumentasi ini tidak dengan sendirinya memindahkan repositori atau berkas.

---

**√OS · |√| · PEBA**  
Planetbintang · Indonesia

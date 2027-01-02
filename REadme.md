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

Struktur berikut memperlihatkan pusat induk, jalur masuk, cabang kepemilikan, repositori, sistem, integrasi, direktori aktif, dan jalur kembali. Seluruh bagian terhubung dalam satu hirarki.

### Peta pusat dan jalur terhubung

```text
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
                  DIREKTORI AKTIF ./
                            |
                            v
                          |√|
                            |
                            +----------> |√PLANETBINTANG|
                                             |
                                             +----> |√_.PB/_|
```

### Susunan tingkat hirarki

| Tingkat | Unsur | Tanggung jawab |
|---|---|---|
| 1 | `|√PLANETBINTANG|` | Identitas induk dan pusat kendali konseptual. |
| 2 | `|_.PB/_|` | Lapisan penghubung seluruh kelompok sistem. |
| 3 | Kepemilikan dan pengelolaan | Organisasi induk, administrator, pengelola tim, dan pemelihara repositori. |
| 4 | Repositori | Pengelompokan GitHub dan repositori utama `planetbintang/planetbintang`. |
| 5 | Sistem | √OS, PEBA, navigasi, manajer file, terminal, dan modul aplikasi. |
| 6 | Integrasi | Hubungan data, dokumentasi, penyimpanan, layanan, dan pengembangan. |
| 7 | Direktori aktif | `./` sebagai penanda root repositori pada branch `io`, bukan folder fisik tambahan. |
| 8 | `|√|` | Penanda ujung lintasan yang terhubung kembali ke pusat sistem. |

### Rangkaian jalur sistem

```text
|√PLANETBINTANG|
       |
       v
   |_.PB/_|
       |
       v
KEPEMILIKAN -> REPOSITORI -> SISTEM
       |            |          |
       +------------+----------+
                    |
                    v
                INTEGRASI
                    |
                    v
            DIREKTORI AKTIF ./
                    |
                    v
                  |√|
                    |
                    +----------> |√PLANETBINTANG|
                                      |
                                      v
                                  |_.PB/_|
```

**Ketentuan hubungan jalur:**
- Pusat `|√PLANETBINTANG|` menaungi seluruh cabang dan menjadi titik rujukan bersama.
- `|_.PB/_|` menghubungkan pusat dengan kelompok kepemilikan, repositori, sistem, dan integrasi.
- Setiap cabang memiliki tingkat dan fungsi masing-masing, tetapi tetap terhubung ke pusat yang sama.
- Simbol `|√|` menandai ujung lintasan dan mengarahkan hubungan kembali ke pusat.
- **Jalur repositori yang diketahui** adalah `GitHub/planetbintang/repositori/planetbintang/./`, dengan `./` menunjuk root repositori branch `io`.
- Nama kelompok seperti `|√KEPEMILIKAN|` dan `|√INTEGRASI|` adalah label struktur konseptual; bukan pernyataan bahwa folder fisiknya telah dibuat.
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

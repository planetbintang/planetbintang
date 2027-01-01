# Kendali Direktori Pusat √

## Tujuan
Pusat `pb_` menjadi indeks dan pintu kendali penelusuran direktori untuk seluruh repositori publik `planetbintang` yang tercatat pada peta integrasi.

## Sumber kebenaran
- `PB_PETA_INTEGRASI.json`: identitas repositori, cabang utama, kelompok, dan status integrasi.
- `PB_INDEKS_DIREKTORI.json`: indeks 50 repositori dan alamat pohon Git.
- `PB_PUSAT_SISTEM.html`: antarmuka filemanager dan terminal perintah `pb_`.
- Isi berkas dan direktori tetap berada pada repositori masing-masing. Pusat tidak membuat salinan isi proyek.

## Perintah terminal
- `pb_bantuan`: bantuan perintah.
- `pb_daftar`: daftar repositori.
- `pb_cari <kata>`: cari repositori.
- `pb_buka <repositori>`: buka repositori.
- `pb_pohon <repositori> [jalur]`: tampilkan pohon direktori dan seluruh turunannya.
- `pb_direktori <repositori> [jalur]`: alias untuk menelusuri direktori.
- `pb_daftar_direktori <repositori>`: muat dan tampilkan struktur repositori.
- `pb_cari_berkas <repositori> <kata>`: cari jalur berkas dan direktori.
- `pb_buka_direktori <repositori> <jalur>`: verifikasi lalu buka direktori yang ada.
- `pb_buka_berkas <repositori> <jalur>`: verifikasi lalu buka berkas yang ada.
- `pb_status_direktori`: jumlah pohon yang sudah dimuat dalam sesi.
- `pb_pindai_direktori [repositori]`: pindai satu repositori atau seluruh daftar.
- `pb_cari_direktori <kata>`: cari nama jalur pada hasil pindai.
- `pb_lihat_direktori <repositori> [jalur]`: tampilkan isi direktori hasil pindai.
- `pb_sinkron_direktori [repositori]`: bandingkan SHA pohon aktual dengan indeks pusat.
- `pb_ekspor_direktori`: ekspor hasil pemindaian menjadi JSON lokal.
- `pb_status`: status katalog dan indeks.
- `pb_segarkan`: muat ulang katalog.

## Aturan keselamatan
1. Mode terminal publik hanya membaca, mencari, dan membuka jalur GitHub.
2. Setiap jalur harus diverifikasi dari pohon Git repositori sebelum dibuka.
3. Tidak ada perubahan massal nama folder, nama berkas, atau isi kode dalam tahap ini.
4. Tidak menghapus, menimpa, atau memindahkan berkas lama.
5. Operasi tulis lintas repositori memerlukan layanan sisi server, autentikasi OAuth/GitHub yang aman, pemeriksaan izin, log audit, dan persetujuan per operasi.
6. Token atau kredensial tidak boleh ditanam pada HTML, JavaScript, atau berkas publik.
7. Tidak membuat GitHub Actions, Workflow, atau Copilot.

## Batas operasional
Pohon direktori dibaca secara langsung dari GitHub saat diminta. `PB_INDEKS_DIREKTORI.json` menjadi sumber metadata pusat; `PB_KATALOG_DIREKTORI.json` adalah catatan pemetaan rinci bertahap dan bukan sumber kebenaran tunggal. GitHub dapat menandai pohon yang terlalu besar sebagai terpotong; antarmuka harus menampilkan peringatan tersebut dan tidak boleh mengklaim daftar lengkap jika API mengembalikan `truncated=true`.


## Hasil audit struktur direktori
- 50 dari 50 repositori memberikan respons pohon Git pada cabang utama.
- 6 pohon ditandai `truncated=true` oleh GitHub API. Nilainya tetap ditandai dan tidak dinyatakan lengkap.
- Metadata jumlah direktori, berkas, entri, SHA pohon, dan status pemeriksaan dicatat di `PB_INDEKS_DIREKTORI.json`.
- Katalog pohon rinci `PB_KATALOG_DIREKTORI.json` saat ini memuat 28 repositori; sisanya tetap dapat ditelusuri langsung melalui panel Filemanager.
- Terminal menyediakan `pb_ringkasan_direktori` dan `pb_info_direktori <repositori>` untuk melihat status inventaris.
- Operasi tulis tetap terkunci sampai layanan autentikasi sisi server dan persetujuan per tindakan disediakan.

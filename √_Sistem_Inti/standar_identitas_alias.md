# Standar Identitas √ dan Alias Pusat _

## Tujuan
Menetapkan identitas aktif sistem inti repositori PLANETBINTANG serta makna simbol garis bawah sebagai penghubung teks pada satu garis yang sama.

## Simbol
- √: identitas aktif sistem inti.
- _: penanda rangkaian teks-teks pada satu garis yang sama; juga alias pusat dan pemisah kata.
- _/: notasi konseptual untuk akar repositori.
- /: pemisah jalur sebenarnya pada URL dan sistem berkas.

## Makna garis teks
Simbol _ menghubungkan beberapa teks dalam satu rangkaian yang berada pada garis sejajar yang sama. Dalam nama folder dan berkas, garis bawah berfungsi sebagai pemisah antarbagian nama. Simbol ini juga tetap digunakan sebagai alias pusat.

## Aturan penamaan
1. Folder inti baru diawali √_.
2. Berkas inti baru diawali √_ jika sesuai dengan konvensi proyek.
3. Gunakan _ untuk memisahkan kata.
4. Hindari tanda hubung pada nama baru.
5. Hindari angka yang tidak memiliki makna fungsional.
6. Gunakan bahasa Indonesia pada nama dan antarmuka.
7. Setiap folder harus memiliki setidaknya satu berkas bermakna.
8. Jangan menghapus fitur lama tanpa persetujuan.
9. Jangan mengubah nama lama sebelum seluruh rujukan diperiksa.
10. Catat pemetaan nama lama ke nama baru saat migrasi dilakukan.

## Pengaktifan
Tampilan utama index.html mengaktifkan pemeriksaan nama dan menghasilkan usulan jalur alias. Pemeriksaan tidak melakukan perubahan berkas secara otomatis.

## Kompatibilitas
Alias _/ adalah notasi internal, bukan protokol sistem berkas baru. GitHub Pages dan peramban tetap menggunakan jalur URL standar.

## Pemetaan seluruh nama yang memakai garis bawah
Direktori terhubung pada halaman utama memetakan setiap nama aktif yang memakai `_`:
- `√_Sistem_Inti/` — folder sistem inti.
- `standar_identitas_alias.md` — standar identitas dan alias.
- `pusat_pembangunan.html` — antarmuka pusat pembangunan.
- `dokumentasi_pusat_pembangunan.md` — dokumentasi pusat pembangunan.

Setiap nama ditautkan ke lokasi sebenarnya. Penambahan nama baru yang mengandung `_` wajib disertai penambahan entri pada direktori halaman utama dan daftar ini. Pengaitan tidak berarti mengganti nama, memindahkan, atau menghapus berkas.

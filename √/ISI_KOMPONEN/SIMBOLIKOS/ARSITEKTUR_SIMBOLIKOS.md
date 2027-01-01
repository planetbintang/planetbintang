# √OS — SIMBOLIKOS

## Identitas inti
**√** adalah simbol pusat dan pengarah sistem. Nama sistem: **SIMBOLIKOS / √OS**. Katalog PEBA di `ISI_KOMPONEN` bukan sekadar daftar dokumentasi; kernel memanggil modulnya untuk menghasilkan elemen antarmuka yang dapat dirender.

## Arsitektur pemrosesan
```
Prompt / kata pengguna
        ↓
SISTEM_KATA · normalisasi, tokenisasi, kamus
        ↓
LOGISI_LOGIKA · operasi, negasi, syarat, kehati-hatian
        ↓
√ · kernel simbolik
   ├── IK : IQ · nalar dan struktur informasi
   ├── EK : EQ · nada bahasa dan konteks interaksi
   └── SK : SQ · tujuan, signifikansi, dan nilai
        ↓
PEBA catalog · pemilihan kategori dan modul nyata
        ↓
Komponen UI + profil tampilan putih-biru
        ↓
MONITORING · jejak tahap, skor sinyal, dan riwayat
```

## Tiga lensa simbolik
- **IK:IQ**: menghitung kecocokan struktur token, aksi, objek, syarat, dan kata yang dikenal.
- **EK:EQ**: mendeteksi sinyal bahasa positif, negatif, atau mendesak untuk mengatur gaya interaksi.
- **SK:SQ**: mendeteksi tujuan belajar, membangun, kepedulian, dan kualitas.
- Skor 0–100 merupakan indikator heuristik dari sinyal teks, bukan tes IQ/EQ/SQ manusia, kesadaran, emosi sungguhan, atau penilaian psikologis.

## Integrasi katalog
Kernel memilih kategori dan nama dasar dari prompt, memanggil `listComponents` dan `createComponent` di `peba/catalog.js`, lalu memasang modul ke area pratinjau. Jika tidak ada kecocokan khusus, kernel memakai pola antarmuka `command_center`. Semua pemilihan tetap dapat dilacak.

## Prinsip LOGISI_LOGIKA
1. Jangan mengarang makna untuk kata yang belum dikenal.
2. Pertahankan negasi dan syarat.
3. Pilihan komponen harus berasal dari katalog yang terdaftar.
4. Bedakan tujuan instruksi dari isi literal.
5. Aksi berisiko seperti penghapusan diberi tanda perlu konfirmasi; kernel ini tidak menjalankan perubahan repository secara otomatis.

## File inti
- `SIMBOLIKOS/kernel-simbolik.js`
- `LOGISI_LOGIKA/mesin-logisi.js`
- `SISTEM_KATA/mesin-kata.js`
- `../../peba/catalog.js`
- `MONITORING/monitor-pemrosesan.js`
- `aplikasi.html`, `aplikasi.js`, `aplikasi.css`

## Batas implementasi
Kernel ini adalah sistem simbolik lokal berbasis aturan yang dapat dijalankan browser, bukan model AI umum yang memahami semua bahasa atau membangun kecerdasan biologis. Kosakata dan aturan harus ditambah dan diuji untuk memperluas cakupan. Akun dan riwayat saat ini tetap lokal pada browser/perangkat.

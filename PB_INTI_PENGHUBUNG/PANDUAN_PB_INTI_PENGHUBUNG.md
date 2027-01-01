# PB_INTI_PENGHUBUNG √

Agen server pusat untuk menghubungkan katalog repositori GitHub milik planetbintang.

## Fungsi

1. Mengautentikasi melalui token GitHub yang disediakan dari lingkungan server.
2. Menemukan repositori pemilik yang dapat diakses oleh token.
3. Membaca pohon Git secara rekursif untuk setiap repositori.
4. Menyimpan daftar repositori, cabang utama, jalur file, jenis objek, ukuran, dan SHA ke katalog JSON lokal.
5. Menyediakan pemeriksaan kesehatan, pembacaan katalog, dan pemicu sinkronisasi yang dilindungi kunci admin.
6. Menyinkronkan ulang secara berkala tanpa mengubah isi repositori GitHub.

## Batas dan keselamatan

- Agen ini hanya membaca metadata dan pohon file GitHub.
- Agen ini tidak mengunggah, menghapus, memindahkan, atau mengubah file repositori.
- Agen ini tidak mengunduh isi berkas atau rahasia repositori.
- Token tidak ditulis ke katalog, log, atau berkas konfigurasi.
- Repositori privat hanya terlihat jika token memiliki izin yang sesuai.
- Gunakan token berizin minimum: Metadata (read) dan Contents (read).
- Simpan token dan kunci admin sebagai variabel lingkungan rahasia server.
- Jalankan di jaringan privat atau di belakang gerbang autentikasi HTTPS.
- Batas API GitHub dan jumlah objek repositori tetap berlaku.
- Pohon yang ditandai terpotong harus diperiksa lebih lanjut per subpohon.

## Persyaratan

- Go 1.22 atau lebih baru.
- Token GitHub dengan akses baca ke repositori yang ingin dikatalogkan.
- Akses keluar HTTPS ke api.github.com.

## Pengaturan Linux

Ekspor variabel lingkungan pada sesi server, jangan masukkan nilai rahasia ke Git:

    export PB_GITHUB_OWNER=planetbintang
    export PB_GITHUB_TOKEN='ISI_TOKEN_DI_SERVER'
    export PB_ADMIN_KEY='KUNCI_ADMIN_PANJANG_DAN_ACAK'
    export PB_BIND=127.0.0.1:8787
    export PB_CATALOG_PATH=data/katalog_repositori.json
    export PB_SYNC_INTERVAL=30m

## Kompilasi program biner

Dari folder PB_INTI_PENGHUBUNG:

    go build -trimpath -ldflags="-s -w" -o pb_inti_penghubung .
    ./pb_inti_penghubung --sekali
    ./pb_inti_penghubung

Perintah pertama menghasilkan program biner untuk sistem operasi dan arsitektur server saat kompilasi.

## Titik layanan

- GET /health : status agen.
- GET /katalog : katalog JSON lokal.
- POST /sinkronkan : sinkronisasi manual, wajib header Authorization: Bearer KUNCI_ADMIN.

Contoh pemanggilan sinkronisasi:

    curl -X POST http://127.0.0.1:8787/sinkronkan -H "Authorization: Bearer $PB_ADMIN_KEY"

## Katalog

Katalog dibuat di data/katalog_repositori.json. Berkas ini adalah hasil pembacaan server, bukan salinan kode sumber. Lindungi folder data dari akses publik dan buat cadangan sesuai kebijakan server.

## Operasi aman

- Mulai dengan token baca-saja.
- Periksa katalog hasil sinkronisasi sebelum menambah fungsi tulis.
- Jangan menjalankan sinkronisasi pada setiap permintaan halaman.
- Batasi akses jaringan ke layanan lokal.
- Rotasi token jika pernah terekspos.
- Jangan menaruh token di URL, HTML, JavaScript browser, atau repositori.
- Tidak ada GitHub Actions, Workflow, atau Copilot yang digunakan.
- Tidak ada file lama yang perlu dihapus untuk memasang agen ini.

## Integrasi berikutnya

Pusat kendali situs dapat membaca katalog melalui jalur layanan server setelah administrator memasang agen dan mengatur proksi HTTPS privat. Sinkronisasi lintas repositori tetap bergantung pada izin token yang diberikan oleh pemilik.

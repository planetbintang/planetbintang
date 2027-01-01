# PB KENDALI DIREKTORI √

## Tujuan
PB_PUSAT_SISTEM.html menjadi pusat pemantauan dan navigasi struktur direktori untuk repositori pada PB_PETA_INTEGRASI.json.

## Cakupan
- Memindai pohon Git secara rekursif pada cabang utama yang tercatat.
- Mencatat nama repositori, cabang, jalur, jenis entri, SHA, ukuran, dan penanda hasil terpotong.
- Mencari nama folder, subfolder, dan berkas dari hasil pemindaian.
- Menelusuri isi direktori dan mengekspor snapshot JSON.

## Perintah terminal
- pb_pindai_direktori : memindai semua repositori.
- pb_pindai_direktori <repositori> : memindai satu repositori.
- pb_cari_direktori <kata> : mencari jalur pada hasil pemindaian.
- pb_lihat_direktori <repositori> [jalur] : menampilkan isi repositori atau subdirektori.
- pb_ringkasan_direktori : menampilkan jumlah repositori dan entri dalam cache.
- pb_ekspor_direktori : mengunduh snapshot PB_PETA_DIREKTORI.json.
- pb_bantuan_direktori : menampilkan bantuan.

## Batas keamanan
- Mode aktif adalah baca, audit, pencarian, dan navigasi.
- Tidak ada folder atau berkas yang dihapus, dipindahkan, diganti nama, atau ditimpa.
- GitHub API publik memiliki batas permintaan; pemindaian 50 repositori dapat gagal sebagian jika batas tercapai.
- Pohon yang ditandai terpotong harus diperiksa per direktori.
- Operasi tulis terpusat membutuhkan layanan sisi server dengan autentikasi GitHub yang aman. Jangan menaruh token di HTML atau JavaScript publik.
- Standarisasi nama harus didahului audit tautan, impor, dan dependensi agar aplikasi tidak rusak.
- Tidak membuat GitHub Actions, Workflow, atau Copilot.

## Status
Pemindaian dinamis berjalan saat diminta di pusat. Snapshot ekspor bukan sinkronisasi latar belakang otomatis.

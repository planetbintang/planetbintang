# Mesin AI PlanetBintang

Direktori ini menambahkan terminal web terkontrol, pengiriman prompt AI melalui layanan backend, dan penyimpanan data lokal berbasis IndexedDB.

## Pengaktifan
Berkas mesin dimuat dari halaman utama repositori. Menu Shell AI muncul pada navigasi utama.

## Terminal
Perintah yang tersedia: bantuan, status, ls, repo, repositori, simpan, baca, hapus, data, ai, dan bersihkan. Terminal ini adalah terminal aplikasi web; terminal ini tidak menjalankan perintah sistem operasi pada peladen.

## Layanan AI
Isi alamat layanan HTTPS atau jalur backend pada kolom Alamat Layanan AI. Layanan harus menerima POST JSON dengan properti prompt, system, repository, dan branch. Balasan teks dikenali dari output, response, text, message.content, atau choices[0].message.content. Jangan menaruh kunci rahasia API pada kode frontend atau repositori publik.

## Penyimpanan
Data disimpan pada IndexedDB peramban dengan nama basis data planetbintang_penyimpanan_ai. Data lokal tidak otomatis tersinkron ke perangkat lain atau repositori GitHub. Sinkronisasi lintas perangkat memerlukan backend dan autentikasi.

## Repositori terhubung
- https://github.com/planetbintang/.L/tree/io
- https://github.com/planetbintang/planetbintang.L
- https://github.com/planetbintang?tab=repositories

Sistem lama tidak dihapus. Fitur baru ditambahkan sebagai panel terpisah.

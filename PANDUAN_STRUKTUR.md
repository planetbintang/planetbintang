# Struktur operasional INTI.AIUONE

## Halaman publik
- `index.html` — halaman utama, navigasi, pencarian, daftar berita, akun, dan langganan.
- `berita.html` — halaman artikel lengkap berdasarkan alamat ringkas.
- `redaksi.html` — halaman penerbitan berita yang memerlukan peran redaktur atau administrator.

## Berkas antarmuka
- `tampilan/gaya.css` — tampilan responsif halaman publik.
- `tampilan/aplikasi.js` — komunikasi halaman utama dengan layanan PHP.
- `tampilan/berita.js` — pengambilan artikel lengkap.
- `tampilan/redaksi.js` — sesi, kategori, dan penerbitan.
- `tampilan/redaksi.css` — tampilan ruang redaksi.

## Layanan dan penyimpanan
- `peladen_php/api.php` — titik masuk layanan.
- `peladen_php/penghubung.php` — sesi, CORS, koneksi PDO, dan fungsi tanggapan.
- `peladen_php/.htaccess` — menonaktifkan daftar isi direktori pada Apache.
- `basis_data/inti_aiuone.sql` — tabel pengguna, kategori, berita, dan langganan.

## Alur data
1. Pengunjung meminta daftar berita melalui layanan API.
2. API hanya mengembalikan artikel berstatus terbit.
3. Pendaftaran menyimpan kata sandi dalam bentuk hash.
4. Login membuat sesi dan token CSRF.
5. Hanya akun redaktur dan administrator yang dapat menerbitkan berita.
6. Alamat surel langganan disimpan pada tabel langganan.

## Batas layanan
Halaman statis dapat diterbitkan melalui GitHub Pages. PHP dan MySQL harus dijalankan pada hosting yang mendukung keduanya. Jangan menaruh kata sandi atau rahasia konfigurasi pada berkas publik.

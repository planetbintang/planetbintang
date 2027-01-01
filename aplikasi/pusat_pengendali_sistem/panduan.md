# Pusat Pengendali Sistem

Aplikasi pertama dalam rangkaian pembangunan 1.100 aplikasi PlanetBintang.

## Menjalankan
Buka `index.html` melalui GitHub Pages atau server statis. Aplikasi menggunakan HTML, CSS, dan ECMAScript Modules untuk runtime web; berkas REIC menjadi kontrak dan metadata native PlanetBintang.

## Fungsi aktif
- Menampilkan delapan layanan sistem.
- Memfilter daftar layanan.
- Menjalankan pemeriksaan status lokal.
- Mencatat aktivitas dan menghapus catatan.
- Tata letak responsif dan dukungan elemen semantik.

## Batas integrasi
Pemeriksaan saat ini berjalan di sisi browser. Status kernel, proses server, perangkat keras, dan layanan jarak jauh memerlukan adaptor backend REIC yang terautentikasi. Tidak ada kredensial rahasia di dalam aplikasi.

## Ekstensi PlanetBintang
`.reic` metadata aplikasi; `.reicdb` kontrak data; `.reicg` deklarasi peristiwa; `.ae` kebijakan akses; `.ea` pertukaran data; `.aeea` deklarasi antarmuka; `.ieje` lapisan; `.nz` konfigurasi inti.

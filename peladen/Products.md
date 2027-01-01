# Products — PlanetBintang

**Path:** `planetbintang/.L/Products.html`  
**Branch:** `io`  
**URL relatif:** `./Products.html`

## Modul
Form sesuai gambar: nama produk, kategori, harga, jumlah stok, deskripsi, upload gambar. CRUD, pencarian, dan ekspor CSV.

## Integrasi
- Navigasi silang ke Products, Orders, Customers, Inventory, Analytics, dan Marketing menggunakan `./`.
- Penyimpanan browser menggunakan localStorage.
- Analytics membaca data lokal modul lainnya.
- Data localStorage hanya tersedia pada browser/perangkat yang sama; sinkronisasi lintas perangkat membutuhkan backend/API.
- Tidak menghapus atau mengganti file lama.

# Orders — PlanetBintang

**Path:** `planetbintang/.L/Orders.html`  
**Branch:** `io`  
**URL relatif:** `./Orders.html`

## Modul
Pengelolaan pesanan: pelanggan, produk, total, tanggal, status. CRUD, pencarian, dan ekspor CSV.

## Integrasi
- Navigasi silang ke Products, Orders, Customers, Inventory, Analytics, dan Marketing menggunakan `./`.
- Penyimpanan browser menggunakan localStorage.
- Analytics membaca data lokal modul lainnya.
- Data localStorage hanya tersedia pada browser/perangkat yang sama; sinkronisasi lintas perangkat membutuhkan backend/API.
- Tidak menghapus atau mengganti file lama.

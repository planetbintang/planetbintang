# Runtime Folder Batch REIC

## Integrasi

```js
// Setelah desktop VMDESKTOPREIC selesai dimuat:
const runtime = window.PBReicBatchRuntime;

// Periksa manifest dan daftar modul:
const batch = await runtime.inspectBatch("batch-0005");
console.table(batch.records);

// Muat modul ke area aplikasi:
const mounted = await runtime.loadModule("batch-0005", "124", document.querySelector("#apps"));

// Lepaskan modul dan event listener ketika jendelanya ditutup:
mounted.dispose();
```

## Kontrak berkas

Setiap modul aktif harus memiliki tiga berkas:
- `index.reic`: struktur antarmuka modul.
- `index.reicss`: gaya modul.
- `index.reicjs`: implementasi JavaScript dengan ekspor `mount(root)`; fungsi ini boleh mengembalikan fungsi pelepas (`dispose`).

Manifest batch besar menyimpan daftar jalur ketiga berkas di `records[].files`. Manifest batch awal memakai daftar `modules[]`; runtime membentuk jalur berdasarkan ID dan nama modul.

## Registri aktif dan duplikasi

Batch yang terdaftar untuk pemuatan: `batch-0001` sampai `batch-0009`, `batch-0010-01`, `batch-0010-02`, dan `batch-0011`.

`batch-0012` tidak dimuat otomatis karena pohon Git-nya identik dengan `batch-0010-01`. Folder tersebut dipertahankan tanpa penghapusan agar riwayat dan data lama tidak hilang. Jangan menghitung keduanya sebagai dua kumpulan modul unik.

## Batas status

Runtime ini menghubungkan pemuatan markup, stylesheet, dan fungsi `mount` dari modul yang tercantum di manifest. Itu tidak otomatis mengubah kerangka modul menjadi fitur bisnis yang lengkap. Sampel batch besar masih berupa kerangka generik; setiap fitur perlu implementasi spesifik, uji perilaku, dan integrasi API sistem inti sebelum diberi status produksi. Pemuatan modul JavaScript hanya untuk kode sumber yang dipercaya dari repositori ini.

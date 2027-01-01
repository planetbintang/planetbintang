# Katalog Komponen √OS — 12.000 modul

Katalog ini berisi **12.000 file JavaScript komponen yang dapat diimpor**. Setiap modul mempunyai nama spesifik berdasarkan komponen dan variasi tampilannya/fungsinya. File menggunakan factory PEBA bersama agar implementasi tidak diduplikasi dan seluruh modul dapat dipanggil konsisten.

## Struktur
`√/ISI_KOMPONEN/√AEEA_<KATEGORI>/KOMPONEN/<nama_komponen>_<varian>.js`

Ada 25 kategori, masing-masing 20 komponen dasar × 24 varian = 480 modul; total 12.000 modul.

## Pemanggilan melalui PEBA
```js
import { createComponent, listCategories } from '../../peba/catalog.js';
const panel = await createComponent(
  '√AEEA_TOMBOL_DAN_AKSI',
  'button_dasar',
  { tag: 'button', text: 'Jalankan', onClick: () => console.log('Aksi') }
);
document.querySelector('#app').append(panel);
console.log(listCategories());
```

## Impor langsung modul
```js
import createButton from './√/ISI_KOMPONEN/√AEEA_TOMBOL_DAN_AKSI/KOMPONEN/button_dasar.js';
document.querySelector('#app').append(createButton({tag:'button',text:'OK'}));
```

## Kontrak modul
Setiap file mengekspor `metadata`, `create(options)`, dan default export `create`. Metadata memuat ID, nama, kategori, dan URL modul. Factory PEBA menyediakan DOM element, class kategori, atribut aksesibilitas, event click/change, konten teks, dan children.

## Batas runtime
File `.js` ini berjalan pada browser dengan ES Modules. Aplikasi lain dapat memanggilnya melalui JavaScript interop atau adapter; bahasa/ekstensi yang tidak mendukung ES Modules tidak dapat mengeksekusi `import` secara langsung.

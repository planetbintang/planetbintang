# PEBA — Panduan integrasi lintas ekstensi

PEBA adalah runtime komponen JavaScript untuk browser dan aplikasi berbasis JavaScript. API dapat dipanggil berulang dari banyak halaman; satu implementasi dipakai bersama.

## HTML: aktifkan nama modul `peba`
Letakkan import map sebelum modul aplikasi:
```html
<script type="importmap">
{"imports":{"peba":"./peba/index.js"}}
</script>
<link rel="stylesheet" href="./peba/index.css">
<script type="module">
import { mount, card, button, toast } from 'peba';
mount('#app', card('Panel', ['Komponen dapat dipakai ulang ', button('Uji', {onClick:()=>toast('PEBA aktif')})]));
</script>
```

## JavaScript / MJS
```js
import { card, mount } from './index.js'; // dari dalam folder peba
```
Dari root gunakan `import { card } from './peba/index.js'`. Bare import `from 'peba'` memerlukan import map (browser) atau konfigurasi alias/package exports (bundler/runtime Node).

## TypeScript / TSX
Gunakan import yang sama dengan path modul, lalu sediakan deklarasi tipe sesuai kontrak proyek. TypeScript harus dikompilasi sebelum dijalankan browser.

## CSS
```css
@import url('./peba/index.css');
```
CSS memuat gaya saja; fungsi pemrosesan dipanggil melalui JavaScript.

## JSON, Markdown, SVG, XML, YAML, PHP, Python, Java, C#, Go, Rust, dan ekstensi non-JavaScript
Ekstensi tersebut tidak otomatis dapat menjalankan modul ES browser. Gunakan file sebagai konfigurasi/data, atau hubungkan ke proses backend melalui API/JSON/HTTP. Untuk Markdown, tulis contoh pemanggilan dalam blok kode; untuk SVG/XML gunakan atribut data dan mount dari JavaScript; untuk bahasa backend buat adapter HTTP sesuai server. Jangan menempelkan sintaks JavaScript mentah ke bahasa yang tidak mendukungnya.

## API inti
- `el`, `append`, `mount`: membuat dan memasang elemen tanpa menyisipkan HTML mentah.
- `button`, `card`, `field`, `badge`, `modal`, `toast`, `dropdown`, `tabs`, `table`, `list`: komponen UI.
- `store`: state sederhana dengan subscribe/unsubscribe.
- `validate`: validasi required, minLength, maxLength, pattern, email.
- `request`: fetch JSON/teks dengan pemeriksaan status HTTP.
- `process`: jalankan handler pemrosesan yang diberikan.
- `register`, `use`, `components`: registrasi dan pemanggilan komponen bernama.

Semua jalur aset memakai path relatif `./`. Hindari menganggap satu sintaks import berlaku untuk seluruh ekstensi file; adapter diperlukan sesuai bahasa/runtime.

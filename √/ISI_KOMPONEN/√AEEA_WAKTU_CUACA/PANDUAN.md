# √ WAKTU & CUACA — modul inti

Modul mandiri untuk jam real-time, kalender Gregorian lokal Indonesia, data cuaca saat ini, dan konversi suhu °N berbasis kalibrasi eksplisit.

## File
- `waktu-cuaca.js`: mesin waktu/cuaca yang dapat diimpor.
- `INTEGRASI.md`: kontrak integrasi dan event.

## Integrasi ES module
```js
import √WaktuCuaca from "./√/ISI_KOMPONEN/√AEEA_WAKTU_CUACA/waktu-cuaca.js";
√WaktuCuaca.mount();
```
Karena karakter √ tidak dapat dipakai sebagai identifier JavaScript pada semua toolchain, contoh yang direkomendasikan:
```js
import WaktuCuaca from "./√/ISI_KOMPONEN/√AEEA_WAKTU_CUACA/waktu-cuaca.js";
WaktuCuaca.mount();
```

## Elemen DOM opsional
Jika elemen berikut tersedia, modul memperbaruinya otomatis: `mainClock`, `mainDate`, `mainDay`, `mainMonth`, `mainTemp`, `mainTempC`, `weatherStatus`, `clockTime`, `clockDate`.

## Kontrak pemrosesan √
- Waktu memakai jam perangkat dan pemformatan zona `Asia/Jakarta`; detik diperbarui setiap detik.
- Kalender menggunakan tanggal Gregorian dari waktu yang sama.
- Cuaca aktual diminta dari Open-Meteo; lokasi perangkat digunakan jika izin tersedia, dengan fallback koordinat Yogyakarta.
- Data cuaca memuat suhu, suhu terasa, kelembapan, angin, presipitasi, kode kondisi, suhu maksimum/minimum, dan peluang hujan.
- °N tidak dikarang: konversi aktif hanya setelah dua titik kalibrasi °C↔°N tersimpan pada `sqrtos-oknelz-scale`.
- Jika jaringan atau lokasi gagal, jam dan kalender tetap berfungsi; status cuaca menampilkan galat.

## API dan event
- `mount()`, `refresh()`, `getState()`, `convertToOknelz(celsius)`, `destroy()`.
- Event `sqrt:time` dan `sqrt:weather` dipancarkan pada root dokumen.
- Event `sqrt:oknelz-calibration` dapat dipancarkan setelah kalibrasi berubah agar tampilan °N dihitung ulang.

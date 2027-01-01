# Kontrak integrasi √ WAKTU & CUACA

1. Impor modul dari jalur relatif repository.
2. Jalankan `mount()` satu kali saat desktop siap.
3. Dengarkan `sqrt:time` untuk sinkronisasi komponen kalender, taskbar, dan penjadwalan.
4. Dengarkan `sqrt:weather` untuk panel cuaca, ringkasan kondisi, dan keputusan UI berbasis data aktual.
5. Baca `getState()` untuk memperoleh snapshot tanpa mengubah state internal.
6. Panggil `refresh()` untuk meminta pembaruan cuaca; `destroy()` melepas interval saat shell dibongkar.
7. Jangan mengarang konversi °N. Gunakan `convertToOknelz` hanya dengan dua titik kalibrasi yang diberikan pemilik sistem.

Semua komponen turunan √ harus memisahkan sumber waktu, data cuaca, presentasi, dan aksi pengguna. Kegagalan cuaca tidak boleh menghentikan jam atau kalender.

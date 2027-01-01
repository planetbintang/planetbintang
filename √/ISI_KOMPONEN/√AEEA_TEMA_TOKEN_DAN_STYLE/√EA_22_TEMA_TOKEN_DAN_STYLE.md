# √EA — Integrasi dan eksekusi komponen

## Kontrak integrasi
- Impor komponen menggunakan jalur relatif dari modul pemanggil.
- Terima konfigurasi dan data secara eksplisit; hindari ketergantungan global tersembunyi.
- Daftarkan komponen pada registri sistem √ dengan identitas unik.
- Terima posisi dan ukuran dari mesin pemetaan tampilan.
- Hubungkan aksi melalui callback atau event bus dan kembalikan hasil terstruktur.
- Lepaskan listener, observer, dan resource ketika komponen dibongkar.

## Siklus eksekusi
Validasi konfigurasi → buat instance → render → hubungkan event → perbarui state → cleanup.

## Status minimum
Komponen harus menangani keadaan awal, memuat, berhasil, kosong, dan gagal tanpa merusak antarmuka.

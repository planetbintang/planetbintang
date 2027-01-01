# Core

Fondasi protokol: identitas, kontrak pesan, validasi dasar, kebijakan capability, error code, dan lifecycle. Semua modul bergantung pada kontrak ini; core tidak mengakses UI atau database secara langsung.

## Komponen aktif

- `contract.md`: kontrak envelope PB/1.0 dan bentuk respons.
- `validator.js`: validasi struktur envelope.
- `message.js`: pembentuk envelope JSON dengan ID acak kriptografis dan validasi sebelum dikirim.
- `capabilities.js`: otorisasi deny-by-default berdasarkan identitas principal dan daftar izin eksplisit.

## Aturan keamanan

- Principal harus berasal dari autentikasi server, bukan dari klaim identitas payload.
- Setiap capability harus diberikan secara eksplisit; tidak ada wildcard otomatis.
- Jangan memasukkan token, kata sandi, cookie, atau secret ke envelope maupun log.
- Validasi payload khusus layanan tetap menjadi tanggung jawab handler.

# Kontrak PB/1.0
Pesan internal minimal memiliki `id`, `type`, `version`, `timestamp`, `source`, dan `payload`. `id` harus unik; `type` berupa nama kemampuan; `version` mengikuti SemVer; payload harus divalidasi sesuai skema layanan. Respons menggunakan `ok`, `requestId`, `data` atau `error`. Jangan pernah memasukkan token, kata sandi, atau secret ke log.

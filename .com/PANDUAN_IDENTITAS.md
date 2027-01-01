# Pemetaan identitas domain PlanetBintang

Direktori ini mendokumentasikan alias domain dan tidak mengklaim kepemilikan atau status pendaftaran DNS.

## Alias terdaftar pada mesin resolusi

- `planetbintang.com`
- `com.planetbintang`
- `pb://planetbintang.com`
- `pb://com.planetbintang`
- `https://planetbintang.com/`
- `https://planetbintang.com/.com`
- `https://planetbintang.com/planetbintang.github.io`

Semua alias tersebut dipetakan oleh mesin resolusi identitas ke akar domain `https://planetbintang.com/`. Jalur alias khusus yang telah ditetapkan diperlakukan sebagai identitas, bukan sebagai jalur berkas.

## Sumber kebenaran

Pemetaan operasional disimpan pada `.planetbintang/inti/mesin_resolusi_identitas.js`. Konfigurasi umum berada pada `.planetbintang/inti/standar_identitas.reic`. Perubahan alias harus dilakukan pada mesin inti dan disertai pengujian.

## Batas operasional

Pemetaan internal tidak mendaftarkan domain, tidak mengubah DNS, tidak menerbitkan sertifikat TLS, dan tidak membuat domain khusus aktif secara otomatis. Domain publik harus diarahkan melalui pengaturan DNS dan hosting yang sah.

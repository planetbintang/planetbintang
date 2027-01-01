# PB PROTOKOL — Indeks Operasional

**Repositori:** `planetbintang/.L` · **Cabang:** `io` · **Versi:** 1.0.0  
**Jumlah dokumen spesifikasi:** 55

Standar bersama untuk √ OS, VMDESKTOPREIC, RILEMANAJER, Browser/WebView, VendorDomain, API, database, VM/VPS, domain, hosting, dan layanan PlanetBintang.

## Status adopsi
- **Ditetapkan:** kontrak dan prosedur tertulis.
- **Diimplementasikan:** kode atau adapter tersedia.
- **Terverifikasi:** tes pada versi tertentu lulus dengan bukti.
- **Aktif:** runtime berjalan dan health check aktual sehat.

Dokumentasi tidak otomatis membuktikan semua fitur sedang aktif. Status aktif hanya sah dengan bukti runtime terkini.

## Aturan umum
Gunakan envelope PB, correlation ID, validasi skema, autentikasi dan otorisasi sisi server, timeout, idempotensi operasi tulis, audit tanpa secret, dan error terstruktur. Pertahankan fitur lama; perubahan pemutus kompatibilitas wajib memiliki versi mayor dan migrasi.

## Daftar dokumen
01. [Arsitektur Inti PB](01-arsitektur-inti.md) — Fondasi UI, gateway, layanan, runtime, adapter, dan storage.
02. [Identitas dan Registri Layanan](02-identitas-layanan.md) — ID stabil, namespace, pemilik, versi, dan penemuan layanan.
03. [Envelope Pesan PB](03-pesan-envelope.md) — Format request, response, event, error, metadata, correlation.
04. [Routing API dan Gateway](04-routing-api.md) — Endpoint, middleware, autentikasi, kuota, timeout, proxy.
05. [Autentikasi dan Sesi](05-autentikasi.md) — Login, token, sesi, rotasi, logout, identitas layanan.
06. [Otorisasi dan RBAC](06-otorisasi.md) — Peran, scope, izin resource, kebijakan deny-by-default.
07. [Manajemen Rahasia dan Kunci](07-rahasia-kunci.md) — Secret, API key, enkripsi, rotasi, pencabutan, redaksi.
08. [Komunikasi Antarproses](08-komunikasi-proses.md) — IPC UI, proses aplikasi, worker, runtime, layanan lokal.
09. [Event Bus dan Pub/Sub](09-event-bus.md) — Topik, event, replay, deduplikasi, retry, dead-letter.
10. [Kanal Realtime dan WebSocket](10-realtime.md) — Koneksi realtime, autentikasi, reconnect, batas koneksi.
11. [Database dan Transaksi](11-database.md) — Query aman, transaksi, migrasi, pool, konsistensi.
12. [Penyimpanan dan RILEMANAJER](12-penyimpanan.md) — Direktori acct/sys/system_ext/cache/config/media/data dan operasi file.
13. [Format Berkas PB](13-format-berkas.md) — REIC, REICSS, REICJS, REICDB, REICG, AE, EA, AEEA, IEJE, NZ.
14. [Runtime dan Eksekusi Aplikasi](14-runtime.md) — Lifecycle aplikasi, sandbox, dependensi, limit, shutdown.
15. [Proses dan Penjadwalan](15-proses.md) — Antrean, prioritas, worker, pembatalan, lease, backpressure.
16. [Antarmuka Modal dan Window Manager](16-modal-window.md) — Modal, fokus, minimize, maximize, close, navigasi.
17. [Browser dan WebView](17-browser-webview.md) — Navigasi URL, origin, sandbox, unduhan, riwayat, iframe.
18. [Pencarian dan Indeks](18-pencarian.md) — Pencarian lintas aplikasi, file, halaman, metadata, ranking.
19. [Notifikasi dan Inbox](19-notifikasi.md) — Prioritas, status baca, preferensi, kanal, retry.
20. [Email dan Pengiriman Pesan](20-email.md) — SMTP/API adapter, template, verifikasi, bounce, status.
21. [Domain dan DNS](21-domain-dns.md) — Zona, record A/AAAA/CNAME/MX/TXT/CAA, propagasi, rollback.
22. [Hosting dan GitHub Pages](22-hosting-pages.md) — Branch publishing, base path, asset, cache, URL verification.
23. [VM dan VPS Provisioning](23-vm-vps.md) — Permintaan, approval, provisioning, lifecycle, akses, terminasi.
24. [Jaringan dan Firewall](24-jaringan.md) — Segmentasi, ingress/egress, port, reverse proxy, firewall.
25. [Sertifikat TLS dan HTTPS](25-tls.md) — ACME, challenge, renewal, expiry, pemasangan, revoke.
26. [Log, Metrics, dan Tracing](26-observabilitas.md) — Log terstruktur, metrik, trace, correlation, retensi, redaksi.
27. [Monitoring dan Dashboard](27-monitoring.md) — Health check, SLO, alert, acknowledgement, status komponen.
28. [Audit Trail dan Riwayat](28-audit.md) — Aktor, tindakan, target, hasil, waktu, integritas audit.
29. [Keamanan Aplikasi](29-keamanan-aplikasi.md) — Threat model, validasi input, CSP, CSRF, XSS, SSRF.
30. [Enkripsi Data](30-enkripsi.md) — Transit, at-rest, klasifikasi, key management, backup encryption.
31. [Validasi Skema dan Kontrak](31-validasi-skema.md) — Schema versioning, strict parsing, compatibility, error.
32. [Konfigurasi dan Feature Flags](32-konfigurasi.md) — Hierarki config, environment, startup validation, flag, rollback.
33. [Cache dan Konsistensi](33-cache.md) — Cache key, TTL, invalidasi, stale data, cache poisoning.
34. [Integrasi Eksternal dan Adapter](34-integrasi-eksternal.md) — Konektor vendor, timeout, retry, rate limit, circuit breaker.
35. [Sinkronisasi Data](35-sinkronisasi.md) — Sinkronisasi perangkat, repositori, delta, konflik, retry.
36. [Backup dan Restore](36-backup.md) — Snapshot konsisten, retensi, enkripsi, checksum, restore drill.
37. [Disaster Recovery](37-disaster-recovery.md) — Failover, prioritas pemulihan, RPO/RTO, insiden, postmortem.
38. [Versi dan Rilis](38-rilis-versi.md) — SemVer, changelog, compatibility, release gate, deprecation.
39. [Kompatibilitas dan Migrasi](39-kompatibilitas.md) — Adapter versi lama, migrasi bertahap, dual-read/write, sunset.
40. [Pengujian dan Quality Gate](40-pengujian.md) — Unit, integration, contract, end-to-end, regression, acceptance.
41. [Kinerja dan Kapasitas](41-kinerja.md) — Latency, throughput, memory, CPU, storage, load shedding.
42. [Pengguna dan Akun](42-pengguna-akun.md) — Lifecycle akun, verifikasi, suspend, penghapusan, ekspor.
43. [Terminal dan Perintah](43-terminal.md) — Command allowlist, direktori kerja, output streaming, audit.
44. [Webhook dan Callback](44-webhook.md) — Endpoint, signature, retry, replay defense, delivery logs.
45. [Persetujuan dan Change Management](45-persetujuan.md) — Approval, separation of duties, risiko, expiry, emergency change.
46. [Manajemen Insiden](46-insiden.md) — Deteksi, klasifikasi, eskalasi, komunikasi, postmortem.
47. [Privasi dan Retensi Data](47-privasi.md) — Minimisasi, tujuan, retensi, ekspor, penghapusan.
48. [Tata Kelola dan Kepatuhan](48-tata-kelola.md) — Pemilik layanan, kontrol, pengecualian, review, evidence.
49. [CLI dan Operasi](49-cli.md) — Command grammar, dry-run, exit code, output terstruktur.
50. [Integrasi √ OS dan Desktop](50-integrasi-os.md) — Shell, menu, modal, launcher, window manager, deep link.
51. [Integrasi File Manager dan Browser](51-integrasi-file-browser.md) — Preview, upload/download, file capability, origin separation.
52. [Integrasi VendorDomain](52-integrasi-vendordomain.md) — Domain, DNS, hosting, server, security, billing, API, DB.
53. [Deployment dan Publikasi Langsung](53-deployment.md) — Preflight, perubahan file, commit, branch publish, verifikasi.
54. [Runbook Operasional PB](54-runbook.md) — Operasi harian, diagnosis, eskalasi, rollback, kesiapan.
55. [Registri Kapabilitas dan Status Adopsi](55-registri-kapabilitas.md) — Inventaris fitur, pemilik, adapter, status, bukti, gap.

## Envelope PB minimum
```json
{"protocol":"PB","version":"1.0","message_id":"pb_unique_id","correlation_id":"pb_trace_id","type":"request","source":"pb.client","target":"pb.service","action":"resource.read","timestamp":"2026-12-16T00:00:00.000Z","payload":{},"security":{"principal":"service-account","scopes":["resource:read"]}}
```

## Urutan adopsi
1. Terapkan fondasi dan kontrol akses (01–10).
2. Hubungkan produk melalui adapter tanpa menghapus jalur lama.
3. Tambahkan contract, integration, security, dan regression test.
4. Catat path kode, commit SHA, versi, hasil uji, endpoint, dan waktu verifikasi.
5. Perbarui registri kapabilitas (55) hanya berdasarkan bukti aktual.


## Implementasi mesin inti 1.2.0

Mesin runtime berada di `.planetbintang/protokol_pb/mesin_protokol_pb.js` dan dimuat oleh halaman akar `index.html`. Antarmuka publik `window.PB` mempertahankan fungsi registri layanan dan peristiwa versi sebelumnya.

### Pemetaan identitas akar

| Bentuk alamat | Tujuan kanonis |
|---|---|
| `.`, `:`, `pb://`, `pb://planetbintang` | `https://planetbintang.github.io/` |
| `planetbintang/planetbintang.github.io` | `https://planetbintang.github.io/` |
| `pb://planetbintang.github.io` | `https://planetbintang.github.io/` |
| `pb://planetbintang.com` | `https://planetbintang.com/` |
| `pb://com.planetbintang` | `https://planetbintang.com/` |

Jalur setelah identitas dipertahankan. Penanda akar `.com`, `.`, dan `:` dibersihkan hanya pada posisi segmen jalur. Host yang tidak terdaftar, HTTP tanpa TLS, kredensial, port khusus, pengodean jalur rusak, dan lintasan `..` ditolak.

### Aritmetika biner

`window.PB.biner` menyediakan normalisasi, penjumlahan, pengurangan nonnegatif, perkalian, pembagian dengan sisa, serta konversi biner dan desimal. Operasi bilangan bulat menggunakan `BigInt` agar tidak kehilangan presisi pada bilangan besar.

### Pengujian

Jalankan pengujian dengan Node.js:

```sh
node .planetbintang/protokol_pb/uji_protokol_pb.js
```

Pengujian mencakup alias akar, pemetaan jalur, penolakan lintasan keluar, validasi alamat, aritmetika biner, registri layanan, dan peristiwa. Status `SIAP` pada pemeriksaan lokal tidak menyatakan bahwa domain eksternal, layanan AI, DNS, atau backend privat telah terhubung.


## Lapisan kompatibilitas halaman akar

Halaman utama memuat mesin inti lalu `.planetbintang/protokol_pb/penghubung_kompatibilitas.js`. Penghubung menyediakan `window.PB_PENGHUBUNG` tanpa menimpa objek global lama:

- `uraiAlamat(alamat)` menjalankan parser mesin inti dalam mode analisis.
- `bukaAlamat(alamat, { hanyaAnalisis: true })` mengembalikan hasil tanpa navigasi.
- `bukaAlamat(alamat)` mengarahkan peramban ke alamat HTTPS hasil resolusi.
- `periksa()` melaporkan ketersediaan mesin baru dan lapisan lama yang opsional.

Pengujian tambahan:

```sh
node .planetbintang/protokol_pb/uji_protokol_pb.js
node .planetbintang/protokol_pb/uji_penghubung_pb.js
```

Pengujian harus dijalankan pada lingkungan Node.js yang mendukung `BigInt`. Pemeriksaan sumber melalui GitHub tidak sama dengan eksekusi pengujian.

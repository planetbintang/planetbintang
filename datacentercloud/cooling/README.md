# Cooling Management

Kategori: Power & Cooling  
Ruang lingkup: Suhu, pendinginan, kelembapan  
Target: 50 fitur dari target platform 1.000 fitur.

## Status fondasi
Halaman responsif, navigasi, pencatatan lokal, pencarian, impor/ekspor JSON, dan pemeriksaan health endpoint tersedia. Data awal bersifat lokal. Operasi infrastruktur nyata menunggu backend dan adapter provider.

## Kontrak API yang perlu diimplementasikan
- GET /health
- GET /v1/cooling
- POST /v1/cooling
- GET /v1/audit-events?resource=cooling

## Persyaratan produksi
Validasi skema dan input, tenant isolation, server-side RBAC/ABAC, audit log, observability, idempotensi, rate limiting, error handling, dan penyimpanan database terversi. Secret hanya disimpan di backend secrets manager.

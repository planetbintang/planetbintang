# IP Management

Kategori: IP & DNS  
Ruang lingkup: IPv4, IPv6, subnet, IP allocation  
Target: 50 fitur dari target platform 1.000 fitur.

## Status fondasi
Halaman responsif, navigasi, pencatatan lokal, pencarian, impor/ekspor JSON, dan pemeriksaan health endpoint tersedia. Data awal bersifat lokal. Operasi infrastruktur nyata menunggu backend dan adapter provider.

## Kontrak API yang perlu diimplementasikan
- GET /health
- GET /v1/ipmanagement
- POST /v1/ipmanagement
- GET /v1/audit-events?resource=ipmanagement

## Persyaratan produksi
Validasi skema dan input, tenant isolation, server-side RBAC/ABAC, audit log, observability, idempotensi, rate limiting, error handling, dan penyimpanan database terversi. Secret hanya disimpan di backend secrets manager.

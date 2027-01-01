# DNS Records

Pengelolaan record DNS A, AAAA, CNAME, MX, TXT, NS, CAA, dan SRV termasuk prioritas dan TTL.

## Fungsi
- CRUD record DNS.
- Ekspor CSV.
- Pemeriksaan DNS publik A, AAAA, MX, TXT, dan NS melalui DNS-over-HTTPS Cloudflare.

## Batasan
Perubahan pada tabel hanya tersimpan lokal; tidak mengubah zona DNS provider. Propagasi aktual bergantung pada nameserver otoritatif, TTL, dan cache resolver.

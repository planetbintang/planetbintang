# Infrastructure configuration templates

Included:

- `nginx/manus-local.conf`: reverse proxy to the existing local app on `127.0.0.1:8080`.
- `cloudflare/cloudflared.example.yml`: Cloudflare Tunnel template with placeholders only.
- `postgres/.env.example`: PostgreSQL connection-variable template; no real password is stored.
- `postgres/init.sql`: minimal starter schema.

Nginx, cloudflared, PostgreSQL, Docker, and live Cloudflare DNS were not installed or enabled. A real domain, Cloudflare tunnel UUID/credentials, and database secret are required before activation.

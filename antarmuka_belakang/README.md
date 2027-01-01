# PlanetBintang Backend Core

Production-oriented backend foundation. Frontend: `https://planetbintang.github.io/.L/backend/`. GitHub Pages serves static files only; Node.js API, PostgreSQL and Redis run separately on a managed host.

## Stack
Node.js 22, Express 5, PostgreSQL 16, Redis 7, JWT, bcrypt, Helmet, CORS allowlist, rate limiting, Pino logs, SQL migration and Docker Compose.

## Start
1. Copy `.env.example` to `.env`; replace all secrets with strong random values.
2. Set database, Redis, JWT secret (32+ random bytes), and CORS origin.
3. Run `docker compose up -d --build`.
4. Run `docker compose exec api npm run migrate`.
5. Provision the first admin through trusted server-side operations. Public admin registration is disabled.
6. Configure TLS/reverse proxy, persistent volumes and backup schedule.
7. Set the `pb-backend-api` meta content in `index.html` to your HTTPS API origin and verify `GET /api/v1/health` returns 200.

## Endpoints
`GET /api/v1/health`; `POST /api/v1/auth/login`; `GET /api/v1/auth/me`; `GET /api/v1/modules`; `GET /api/v1/audit`; `GET /api/v1/metrics`; `GET/POST /api/v1/jobs`.

## Production activation
Code and deployment definitions are committed; this does not imply a live server exists. Activation requires host deployment, DNS/TLS, secrets, admin provisioning, persistence, backup/restore tests and healthy dependency probes. Keep secrets out of Git and browser code. Use private object storage for uploaded files.

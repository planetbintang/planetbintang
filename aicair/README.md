# AI CAIR — PlanetBintang AI Platform
Dashboard: https://planetbintang.github.io/.L/aicair/  
Source: `planetbintang/.L/aicair/` · branch `io`.

## 20 menu
Dashboard; AI Chat; AI Models; AI Agents; Agent Builder; AI Workflows; AI Orchestration; Knowledge Base; RAG Engine; Data Center; API Gateway; Integrations; Memory Manager; Prompt Studio; Evaluation; Monitoring; Security Center; Automation; Storage Manager; System Settings.

## Deployment model
GitHub Pages hanya menyajikan UI statis. Model inference, authentication, tenant storage, RAG ingestion dan audit memerlukan backend Node.js yang berjalan pada server terpisah. UI memanggil `/api` pada origin yang sama secara default; bila backend berada di host lain, set `localStorage.setItem("aicair_api","https://API-HOST/api")` dari konsol browser dan atur `AICAIR_ALLOWED_ORIGIN` pada server ke origin Pages.

## Run backend
Requires Node.js 20+. Copy `server/config.example.env` to environment variables (jangan commit file rahasia), set a unique `AICAIR_TOKEN_SECRET` (32+ chars), admin email/password, and provider base URL/API key/model. From `server/` run `npm start`. Default bind is localhost:8787; put behind HTTPS reverse proxy before public exposure. Configure `AI_BASE_URL`, `AI_API_KEY`, and `AI_MODEL` on server only. Never put provider credentials in browser storage.

## API
- `GET /api/health` — health check.
- `POST /api/auth/login` — email/password, returns 8-hour bearer token.
- Authenticated: `GET /api/status`, `GET /api/models`, `GET|POST /api/agents`, `GET /api/workflows`, `GET|POST /api/knowledge/documents`, `POST /api/knowledge/search`, `POST /api/chat`, `GET /api/audit`.

## Security and production boundary
Starter backend includes scrypt password hashes, signed expiring bearer tokens, tenant-scoped records, input limits, provider secrets in environment, origin allowlist and audit events. It uses local JSON files and lexical retrieval for a portable starter, not a managed database or semantic vector database. Before production multi-user exposure, migrate storage to PostgreSQL, use managed secret storage/KMS, TLS, rate limiting/WAF, backups, malware-scanned object uploads, retention jobs, external observability, formal RBAC policies, approval gates for tools, and automated evaluation. Agent/workflow registries are controlled definitions; arbitrary tool execution is intentionally not enabled by default. GitHub Pages itself cannot run the Node backend.

## Data and privacy
Data is stored under `AICAIR_DATA_DIR`; protect and back up this directory. Do not ingest sensitive or regulated data without an approved retention and access policy.

## Filtered unified system
The 20 official references are mapped in `integrations.json` into six capability filters: AI Core, AI Agents, Development, Backend & Data, Cloud & Operations, and Observability. The System Integration screen searches by provider, capability, and internal subsystem. References are architecture/API documentation only; this registry does not copy third-party code, execute remote scripts, or transmit tenant data automatically.

### Internal capability mapping
- AI Core / Model Gateway: OpenAI-compatible server-side adapter; provider credentials remain in server environment.
- AI Agent Center / Builder: tenant-scoped agent definitions; new agents start in draft.
- Live Code IDE / Code Generator: integration boundary and planned connection to the existing `.L/livecode`; no claim that an in-browser compiler is supplied by this dashboard.
- File Manager / Repository Manager: integration boundary to existing `.L/rile` and GitHub; repository writes require authenticated GitHub permissions and explicit actions.
- Backend / Database: current starter uses tenant-scoped JSON stores. PostgreSQL, vector database, object storage, migrations, backups and concurrency hardening remain production work.
- API Gateway / Workflow Automation: REST API and controlled workflow definitions. Arbitrary shell/tool execution is not enabled.
- Cloud / Deployment / Monitoring: mapped adapters for Cloudflare, Docker, Kubernetes, Railway, Render, Grafana and Datadog; each needs separately configured credentials, permissions and deployment targets.
- Security / Evaluation: token auth, password hashing, tenant scoping and audit events exist in the starter. Add formal RBAC, rate limiting, CSRF policy where applicable, secret manager/KMS, security testing, approval gates and automated evaluation before multi-user production.

### Filter policy
Only the allowlisted 20 references in `integrations.json` are displayed. Category and text filters run locally in the UI. External links open in a separate tab with `noopener noreferrer`. Do not place API keys or user secrets in this public static repository.

## Source files and conventional extensions
The implementation uses conventional file types rather than proprietary placeholder extensions:
- `.html`, `.css`, `.js`: GitHub Pages interface and browser interactions.
- `.mjs`, `package.json`: Node.js ES-module API server and npm scripts.
- `.json`: integration registry and local runtime data.
- `.yaml` / `.yml`: Docker Compose, OpenAPI contract and GitHub Actions CI.
- `.sql`: PostgreSQL target schema for the planned persistent database migration.
- `.env.example`: documented server-only environment variables; copy to a private `.env` on the backend host.
- `Dockerfile`, `.dockerignore`, `.gitignore`: container build and repository hygiene.
- `.test.mjs`: Node built-in test runner contracts.

### Validate and run
From `aicair/server/`:
```sh
npm run check
npm test
```
For a container deployment, copy `server/.env.example` to `server/.env`, fill unique secrets on the server, then run `docker compose -f compose.yaml up -d --build` from `aicair/`. Keep the published port behind an HTTPS reverse proxy and restrict network access. The included JSON store remains the active starter storage; `server/schema.sql` is a PostgreSQL migration foundation and is not yet wired into the runtime.

# PlanetBintang Configuration Control Plane

**AIREBER is the single source of truth for authentication, database persistence, configuration API, service registry and version history.** Do not deploy a second PHP/MySQL configuration backend.

## Existing backend components
- Authentication and member records: `aireber/src/routes/api.account.ts`.
- Configuration API: `aireber/src/routes/api.config.ts`.
- PostgreSQL schema: `aireber/db/schema.ts`.
- Database migrations: `aireber/netlify/database/migrations/`.
- Browser configuration engine: `planetbintang-config.js`.
- Cross-application bridge: `planetbintang-config-client.js` and `planetbintang-config-bridge.js`.
- Service manifest: `planetbintang-service-registry.json`, sourced from `data/system-registry.json`.

## Canonical API
- `POST /api/account` with `action=register|login|logout`.
- `GET /api/config?action=bootstrap` loads system config, the signed-in member config, role and service registry.
- `POST /api/config` with `action=sync` saves either `system` or `member` configuration using version checks.
- `GET /api/config?action=versions&scope=member|system` lists authorized versions.
- `POST /api/config` with `action=restore` restores an authorized version.
- `POST /api/config` with `action=registry-sync` refreshes the service registry (admin only).

## Isolation and authorization
The API derives member ownership from the authenticated AIREBER session user ID. A member can read/write only their own member configuration. System configuration, registry writes and system restores require `role=admin`. Admin emails are set using `AIREBER_ADMIN_EMAILS` before registration. Do not accept a tenant/user ID from the browser as an authority.

## Shared application integration
Load the canonical engine, client facade and bridge in each application:

```html
<script src="/.L/planetbintang-config.js"></script>
<script src="/.L/planetbintang-config-client.js"></script>
<script src="/.L/planetbintang-config-bridge.js"></script>
```

 App-specific controls should call `PlanetBintangConfig.get()`, `sync()`, or subscribe to configuration changes. Existing app-specific operations still require their own backend authorization.

## Deploy
1. Deploy `aireber/` to Netlify with Netlify Database enabled.
2. Apply the migrations in timestamp order, including `20261215162000_planetbintang_configuration_center` and `20261215170000_planetbintang_configuration`.
3. Set `AIREBER_ADMIN_EMAILS` in Netlify environment variables before the administrator account registers.
4. Confirm `/api/account?action=health` and `/api/config?action=health`.
5. Open the PlanetBintang Configuration Center. In **Data & Integrasi**, enter the deployed AIREBER HTTPS site origin, then login.
6. As administrator, run **Sinkronkan registri otomatis** to populate the service registry.
7. Test member A/B isolation, member/system role checks, stale-version conflicts, audit entries and restore.

GitHub Pages is the static frontend only. Database-backed sync becomes active only after the AIREBER Netlify deployment and database migrations are available.

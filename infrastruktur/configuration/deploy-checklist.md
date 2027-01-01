# AIREBER configuration deployment checklist

- [ ] Deploy `aireber/` on Netlify with Netlify Database enabled.
- [ ] Apply database migrations in timestamp order.
- [ ] Set `AIREBER_ADMIN_EMAILS` before the administrator registers.
- [ ] Verify `/api/account?action=health` and `/api/config?action=health`.
- [ ] Enter the deployed HTTPS AIREBER origin in Configuration Center → Data & Integrasi.
- [ ] Register/login using AIREBER account.
- [ ] Admin syncs `planetbintang-service-registry.json`.
- [ ] Verify member A cannot read/write member B configuration.
- [ ] Verify non-admin cannot read/write system configuration or registry.
- [ ] Verify version conflicts, audit trail and restore.
- [ ] Set `REIC_ALLOWED_ORIGINS` to the exact Pages origin if deployment differs from default.
- [ ] Keep all database and model-provider secrets in Netlify environment variables only.

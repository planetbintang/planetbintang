# Backend API contract

The static client must never contain a GitHub token. A trusted backend is required for repository writes and privileged execution.

Expected authenticated endpoints: GET /api/workspaces/:id/files; PUT /api/workspaces/:id/files/:path (ETag/version check); POST /api/workspaces/:id/validate; POST /api/github/commits; POST /api/deployments; GET /api/audit.

Require authentication, authorization, CSRF protection, path traversal prevention, rate limits, request-size limits, audit logs, and server-side GitHub App credentials. Execute user code only in isolated workers with filesystem, process, and network restrictions.
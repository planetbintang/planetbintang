# SUMBER OS Terminal API

This is a small, authenticated Bash-backed service for the desktop terminal.

## Environment
- `PORT` (optional, default 8787)
- `TERMINAL_TOKEN` (required, long random secret)
- `GITHUB_TOKEN` (optional; enables `sync-l`; fine-grained token with Contents read/write on both `planetbintang/.L` and `planetbintang/WEBAPLIKASI`)
- `ALLOWED_ORIGIN` (recommended; exact deployed WEBAPLIKASI origin)

Install Node.js 20+ and run. Git and rsync are required only when `sync-l` is enabled:
`node server/terminal-server.mjs`

The API intentionally exposes only `help`, `status`, and `sync-l`. It does not accept arbitrary shell commands from the browser. `TERMINAL_TOKEN` is mandatory. Without `GITHUB_TOKEN`, the API starts in read-only mode and `sync-l` returns HTTP 503. With `GITHUB_TOKEN`, the `sync-l` action shallow-clones branch `io` from both repositories, copies all source contents (including dotfiles) into `./webaplikasi/`, commits and pushes to destination branch `io`.

Do not commit tokens. GitHub Pages is static hosting and cannot run this Node.js service; deploy this service on a trusted Node-capable host, configure the environment variables there, then set the desktop's Terminal API URL and token.

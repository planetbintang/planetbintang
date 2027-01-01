# Deployment Gate

GitHub Pages serves the static dashboard and docs. A private API requires a separate HTTPS server. Release: tests pass -> security review -> maintainer approval -> publish -> verify deployed URL and commit SHA. Static publication does not mean the backend is live.

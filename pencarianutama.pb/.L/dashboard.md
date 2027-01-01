# Dashboard

Ringkasan kesehatan layanan email, server, koneksi, dan antrean.

## URL

`./dashboard.html`

## Features

- Responsive interface following the Email Server Management Center dashboard visual.
- Shared left navigation linking all 12 modules through relative `./` paths.
- Summary cards, server status overview, illustrative connection and queue charts, and quick links.
- Browser-local persistence using `localStorage` under `planetbintang.email-center.v1`.

## Data and integration boundary

This page is a static GitHub Pages front end. Data is sample/demo data and edits are saved only in the current browser. Actual mailbox provisioning, DNS changes, SMTP configuration, IP firewall actions, host operations, queue delivery, and security enforcement require a separately deployed authenticated backend/API. Never put server credentials or API secrets in this static page.

## Publish

Repository: `planetbintang/pencarianutama`  
Branch: `io`  
Directory: `.L/`

# Host Configuration for Email Server

A responsive, browser-based configuration interface for email service endpoints. The HTML file includes its CSS and JavaScript; no build step or third-party library is required.

## Files

- [host-configuration.html](./host-configuration.html) — interactive configuration page.
- [host-configuration.md](./host-configuration.md) — this guide.

## Menu

| Menu | Purpose |
|---|---|
| Hosts | Add and remove SMTP, IMAP, and POP3 server host entries. |
| Ports | Select protocol ports and transport mode. |
| Protocols | Choose mail protocol, timeout, pooling, and keep-alive. |
| SSL/TLS | Configure STARTTLS or implicit TLS, certificate verification, and minimum TLS version. |
| Authentication | Select supported authentication mechanisms and enter a username. |
| Rate Limits | Set concurrent connection, message, burst, and window limits. |

## Common ports

| Port | Service |
|---:|---|
| 25 | SMTP relay |
| 465 | SMTP over implicit TLS (SMTPS) |
| 587 | SMTP submission, commonly with STARTTLS |
| 143 | IMAP |
| 993 | IMAP over TLS (IMAPS) |
| 110 | POP3 |
| 995 | POP3 over TLS (POP3S) |

Always follow the values supplied by your mail provider or server administrator.

## Features

- Responsive layout and accessible tab navigation.
- Host list with validation and remove action.
- Port recommendations based on selected protocol.
- TLS, authentication, timeout, and rate-limit controls.
- Browser-local persistence using `localStorage`.
- Import and export JSON configuration.
- Copy configuration summary.
- Reset saved settings.

## Security and operational notes

- This static page is a configuration editor, **not an SMTP/IMAP/POP3 client**. It does not open a socket, verify a remote host, or change server-side settings.
- Dashboard status is informational; no live server metrics or connection tests are performed.
- Credentials are deliberately excluded from browser persistence, JSON exports, and copied summaries. The password field is intentionally transient.
- Prefer TLS 1.2 or newer, certificate verification, OAuth2 where supported, and secret storage on a trusted backend.
- PLAIN and LOGIN authentication must only be used over a properly protected TLS connection.
- Enforce rate limits on the actual mail server or backend; browser settings alone cannot enforce them.

## Use

1. Open `host-configuration.html` in a browser.
2. Enter a mail host and select SMTP, IMAP, or POP3.
3. Confirm the correct port and TLS mode with your provider.
4. Configure protocol, authentication, and connection limits.
5. Save locally, or export JSON to transfer non-secret configuration.
6. Import a previously exported JSON file when needed.

## Navigation

The documentation link is relative: `./host-configuration.md`. Keep both files in the same `.L` directory.

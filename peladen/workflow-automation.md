# Workflow Automation

Pusat workflow automation dengan 12 menu: triggers, actions, conditions, timers, templates, active-flows, history, debug, variables, schedules, approvals, notifications.

Semua halaman berada di direktori `.L/` dan menggunakan tautan relatif `./`. Buka `triggers.html` sebagai halaman awal, lalu gunakan navigasi untuk berpindah menu.

## Menu
- [triggers](./triggers.html) — [Dokumentasi](./triggers.md)
- [actions](./actions.html) — [Dokumentasi](./actions.md)
- [conditions](./conditions.html) — [Dokumentasi](./conditions.md)
- [timers](./timers.html) — [Dokumentasi](./timers.md)
- [templates](./templates.html) — [Dokumentasi](./templates.md)
- [active-flows](./active-flows.html) — [Dokumentasi](./active-flows.md)
- [history](./history.html) — [Dokumentasi](./history.md)
- [debug](./debug.html) — [Dokumentasi](./debug.md)
- [variables](./variables.html) — [Dokumentasi](./variables.md)
- [schedules](./schedules.html) — [Dokumentasi](./schedules.md)
- [approvals](./approvals.html) — [Dokumentasi](./approvals.md)
- [notifications](./notifications.html) — [Dokumentasi](./notifications.md)

## Penyimpanan dan keamanan
Editor dasar menyimpan draft/konfigurasi lokal melalui localStorage. Operasi nyata seperti email, API, database, approval lintas pengguna, dan schedule server harus dihubungkan ke backend; jangan menaruh API key di browser.
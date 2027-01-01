# Manage Accounts — Email Account Management

## Tujuan
Kelola akun, pencarian, status mailbox, kuota, dan penghapusan.

## Navigasi terintegrasi
- [Create Account](./Create Account.html)
- [Manage Accounts](./Manage Accounts.html)
- [Aliases](./Aliases.html)
- [Forwarding](./Forwarding.html)
- [Auto-responders](./Auto-responders.html)
- [Filters](./Filters.html)
- [Quotas](./Quotas.html)

## Fungsi
- Halaman HTML mandiri berisi HTML, CSS, dan JavaScript.
- Desain responsif putih-biru mengikuti referensi.
- Navigasi relatif `./` menghubungkan seluruh menu Email Services.
- Data demo disimpan pada `localStorage` dengan key `planetbintang.emailAccounts.v1`.
- Form, daftar data, edit/hapus, pencarian, status, dan kuota sesuai menu.

## Integrasi produksi
Data tersimpan di browser. Mailbox sungguhan, alias routing, forwarding, autoresponder, filter server-side, autentikasi, dan statistik kuota memerlukan backend/API serta mail server. Jangan menaruh password atau secret di JavaScript klien.

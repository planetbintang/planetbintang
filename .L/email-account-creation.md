# Email Account Creation Interface

Modul frontend pengelolaan akun email pada folder `.L/`.

## Menu
1. **Create Account** — validasi email/domain, password dan konfirmasi, tipe akun, kuota mailbox, forwarding awal, dan auto-responder awal.
2. **Manage Accounts** — pencarian, ringkasan akun, aktif/nonaktif, hapus akun, ekspor JSON, dan impor JSON.
3. **Aliases** — menambahkan alias ke mailbox tujuan dan menghapus alias.
4. **Forwarding** — mengatur alamat tujuan penerusan dan status aktif/nonaktif.
5. **Auto-responders** — mengatur status, subjek, dan isi balasan otomatis.
6. **Filters** — membuat aturan berdasarkan pengirim/subjek/penerima, kata kunci, dan aksi pesan.
7. **Quotas** — melihat alokasi kuota tiap akun dan mengatur kuota default untuk akun baru.

## Berkas
- `.L/email-account-creation.html` — HTML, CSS responsif, dan JavaScript terintegrasi.
- `.L/email-account-creation.md` — dokumentasi.

## Integrasi
- Data demo disimpan pada localStorage browser dengan key `planetbintang.emailAccounts.v1`.
- Seluruh menu menggunakan sumber data akun yang sama.
- Ekspor/impor JSON tersedia di Manage Accounts.
- Navigasi menu internal memakai hash URL; tautan lintas halaman dapat memakai path relatif `./`.

## Batasan
Ini adalah frontend statis untuk GitHub Pages. Data dan pengaturan hanya tersimpan lokal pada browser. Pembuatan mailbox server, autentikasi, pengiriman email, forwarding sungguhan, auto-reply, filter email, dan sinkronisasi antarperangkat membutuhkan API backend/mail server. Password tidak disimpan dalam data akun.

## Publikasi
- Repository: `planetbintang/pencarianutama`
- Branch: `io`
- Folder: `.L/`

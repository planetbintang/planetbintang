# PlanetBintang GitHub Repository Kernel

Kernel backend untuk desktop `/webaplikasi/`. Kernel menggunakan GitHub REST API dan token server-side untuk mengakses seluruh repositori yang diizinkan pada akun yang mengautentikasi token. Ini bukan mirror seluruh GitHub.com dan tidak dapat melewati izin akun.

## Persyaratan
- PHP 8.1+
- Ekstensi PHP cURL
- HTTPS
- Environment server `GITHUB_TOKEN` dengan fine-grained repository permissions minimum yang diperlukan.
- Jangan pernah menaruh token pada JavaScript, HTML, database yang dapat dibaca publik, atau Git.

## Antarmuka desktop\n\nBuka `/webaplikasi/github-desktop/workspace.php` melalui server PHP. Antarmuka ini memakai kernel untuk daftar repositori, branch, commit, tree, dan pembacaan file. Tampilan saat ini bersifat baca-saja; operasi tulis kernel dilindungi `KERNEL_ADMIN_KEY` dan belum dibuka ke browser agar kunci admin tidak terekspos.\n\n## Endpoint
- `kernel.php?action=health`
- `kernel.php?action=repositories&page=1&visibility=all` (maksimum 100 per halaman)
- `kernel.php?action=branches&repo=owner/name`
- `kernel.php?action=commits&repo=owner/name&branch=main`
- `kernel.php?action=tree&repo=owner/name&branch=main`
- `kernel.php?action=read&repo=owner/name&path=README.md&ref=main`\n- `kernel.php?action=write&repo=owner/name` (POST; wajib header `X-Kernel-Key` yang cocok dengan `KERNEL_ADMIN_KEY` server)
- `POST kernel.php?action=write&repo=owner/name` JSON: `{"path":"README.md","content":"...","message":"Update README","branch":"main","sha":"optional-current-blob-sha"}`

## Instalasi pada server
1. Tempatkan folder ini di document root PHP server (misalnya `/webaplikasi/github-desktop/`).
2. Aktifkan PHP cURL.
3. Atur `GITHUB_TOKEN` pada environment server. Gunakan fine-grained token dan beri akses hanya ke repositori serta izin Contents/Metadata yang diperlukan.
4. Untuk endpoint write, atur rahasia acak `KERNEL_ADMIN_KEY`; kirim nilainya hanya dari klien tepercaya melalui header `X-Kernel-Key`. Jangan tanamkan kunci ini di JavaScript publik.
5. Uji endpoint `?action=health` melalui HTTPS.
6. Hubungkan desktop launcher ke endpoint kernel. Jangan arahkan endpoint ini ke GitHub Pages karena Pages tidak mengeksekusi PHP.

## Batasan dan keamanan
- Kernel mengakses repositori yang dapat dilihat token; tidak dapat membaca semua repositori publik/pribadi di GitHub secara global.
- API write melakukan commit file melalui GitHub Contents API; ini bukan clone/pull/push Git lokal dan tidak menggantikan GitHub Desktop native. Antarmuka workspace saat ini belum menyediakan editor atau tombol commit.
- Endpoint write wajib dilindungi autentikasi admin/session, CSRF protection, dan pembatasan akses pada reverse proxy sebelum dipakai produksi. Jangan membuka endpoint write ke internet tanpa lapisan tersebut.
- API memiliki pagination dan rate limits; iterasikan halaman repositori dan tangani respons 403/429.

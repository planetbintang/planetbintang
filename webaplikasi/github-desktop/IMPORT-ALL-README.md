# Import All Repositories — PlanetBintang File Manager

This feature is committed on branch `io` under `webaplikasi/github-desktop/`.

## Files
- `import-all-repositories.html` — progress interface; admin token is held only in page memory.
- `import-all-repositories.php` — server-side importer; GitHub credentials never enter browser code.
- `import-all-repositories.sql` — job, repository, and audit-log tables.

## Server requirements
- PHP 8.1+ with cURL and PDO MySQL enabled.
- MySQL database; import the SQL file with phpMyAdmin.
- A GitHub token with read access to every repository intended for import.
- Configure these environment variables in the PHP hosting environment:
  - `GITHUB_TOKEN`: server-only GitHub token; never commit it.
  - `WEBAPLIKASI_ADMIN_TOKEN`: long random token used by the admin interface.
  - `DB_DSN`: for example `mysql:host=127.0.0.1;dbname=webaplikasi;charset=utf8mb4`.
  - `DB_USER` and `DB_PASSWORD`.
  - `WEBAPLIKASI_IMPORT_ROOT`: absolute storage path outside the public document root.

## Run
1. Deploy the PHP endpoint to a PHP-enabled server. GitHub Pages is static hosting and cannot execute PHP.
2. Set the environment variables on the server and import the SQL schema.
3. Open `import-all-repositories.html` from the deployed PHP application.
4. Enter the application admin token, select **Inventarisasi & Mulai Impor**, then run **Proses Batch Berikutnya** until the job is complete.
5. Use **Lihat Progres** to refresh persisted progress.

## Safety behavior
- Public repositories are written under the storage root's `public/` folder; private and internal repositories are written under `private/`. Both are outside the web root.
- Existing files are never overwritten.
- Files with secret-like names or detected credential patterns are skipped and logged.
- Files larger than 1 MB are skipped; truncated Git trees fail closed rather than silently claiming a complete import.
- The importer does not push copied content to any GitHub repository.
- Private repository data must remain in access-controlled server storage. Do not move it into the public `planetbintang/webaplikasi` repository.

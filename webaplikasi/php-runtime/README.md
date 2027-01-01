# PlanetBintang PHP Runtime — Debian 13

PHP is open-source software. This installer uses Debian's signed package repositories instead of copying an unverified PHP source archive.

## Install

Run on the Debian 13 server itself:

```bash
sudo bash install-php-debian13.sh
```

The script installs PHP CLI, PHP-FPM, PDO MySQL, cURL, mbstring, XML, ZIP, GD, Intl, BCMath, OPcache and Readline. It enables and starts the version-matched PHP-FPM service.

## Verify

```bash
php --version
php -m
systemctl status "php$(php -r 'echo PHP_MAJOR_VERSION.".".PHP_MINOR_VERSION;')-fpm"
```

## Important deployment notes

- This script must be run on a Debian 13 server with root/sudo access. Saving it to GitHub does not install PHP on GitHub Pages.
- GitHub Pages serves static files and does not execute PHP. The PHP importer endpoint must be deployed to a PHP-enabled VPS or hosting service.
- Configure Nginx or Apache to pass PHP requests to the installed FPM socket before exposing the application.
- Keep `GITHUB_TOKEN`, `WEBAPLIKASI_ADMIN_TOKEN`, and database credentials in server environment variables or a protected secret manager. Never commit secrets.
- Put repository import storage outside the public document root and enforce authentication.
- phpMyAdmin is a separate application; install and secure it separately if required.

#!/usr/bin/env bash
# PlanetBintang PHP runtime installer — Debian 13
# Installs distribution-maintained PHP packages; does not download untrusted source.
set -Eeuo pipefail

if [[ "${EUID}" -ne 0 ]]; then
  echo "Jalankan sebagai root: sudo bash install-php-debian13.sh" >&2
  exit 1
fi

if [[ ! -r /etc/os-release ]]; then
  echo "Tidak dapat mendeteksi distribusi Linux." >&2
  exit 1
fi
. /etc/os-release
if [[ "${ID:-}" != "debian" || "${VERSION_ID:-}" != "13" ]]; then
  echo "Skrip ini ditujukan untuk Debian 13. Terdeteksi: ${PRETTY_NAME:-unknown}" >&2
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y --no-install-recommends \
  ca-certificates curl unzip \
  php-cli php-fpm php-common php-mysql php-curl php-mbstring \
  php-xml php-zip php-gd php-intl php-bcmath php-opcache php-readline

PHP_VERSION="$(php -r 'echo PHP_MAJOR_VERSION.".".PHP_MINOR_VERSION;')"
FPM_SERVICE="php${PHP_VERSION}-fpm"

systemctl enable --now "${FPM_SERVICE}"

install -d -m 0755 /etc/php/${PHP_VERSION}/mods-available
cat > "/etc/php/${PHP_VERSION}/mods-available/planetbintang.ini" <<'INI'
; PlanetBintang PHP runtime defaults
expose_php=Off
display_errors=Off
log_errors=On
error_reporting=E_ALL
memory_limit=256M
max_execution_time=120
max_input_time=60
post_max_size=32M
upload_max_filesize=32M
date.timezone=Asia/Jakarta
opcache.enable=1
opcache.enable_cli=1
opcache.memory_consumption=128
opcache.interned_strings_buffer=16
opcache.max_accelerated_files=20000
INI

phpenmod planetbintang
systemctl restart "${FPM_SERVICE}"

echo
echo "PHP runtime berhasil dipasang."
php --version | head -n 1
echo "FPM service: ${FPM_SERVICE}"
systemctl --no-pager --full status "${FPM_SERVICE}" | sed -n '1,8p'
echo
echo "Catatan: PHP-FPM telah aktif. Hubungkan socket FPM ke konfigurasi Nginx/Apache sesuai server."

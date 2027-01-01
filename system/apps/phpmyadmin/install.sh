#!/usr/bin/env bash
# PlanetBintang / SUMBER OS — phpMyAdmin system installer
# Debian 13; run from SSH as root. Idempotent; does not create database users.
set -Eeuo pipefail

log(){ printf '\n[phpMyAdmin] %s\n' "$*"; }
fail(){ printf '\n[phpMyAdmin] ERROR: %s\n' "$*" >&2; exit 1; }

[[ "${EUID}" -eq 0 ]] || fail "Jalankan sebagai root: sudo bash install.sh"
[[ -r /etc/os-release ]] || fail "Tidak dapat mendeteksi sistem operasi."
. /etc/os-release
[[ "${ID:-}" == "debian" ]] || fail "Installer ini ditujukan untuk Debian 13; terdeteksi: ${PRETTY_NAME:-unknown}."
[[ "${VERSION_ID:-}" == "13" ]] || log "Peringatan: versi Debian bukan 13 (${VERSION_ID:-unknown}); lanjutkan hanya jika paket kompatibel."

command -v apt-get >/dev/null 2>&1 || fail "apt-get tidak tersedia."
export DEBIAN_FRONTEND=noninteractive

log "Memperbarui indeks paket"
apt-get update

log "Menonaktifkan pembuatan database konfigurasi otomatis dbconfig-common"
if command -v debconf-set-selections >/dev/null 2>&1; then
  printf '%s\n' 'phpmyadmin phpmyadmin/dbconfig-install boolean false' | debconf-set-selections
fi

log "Memasang Apache, PHP, MariaDB, dan phpMyAdmin"
apt-get install -y apache2 mariadb-server php php-cli php-mysql php-mbstring php-xml php-curl php-zip php-gd php-intl phpmyadmin

log "Mengaktifkan konfigurasi Apache phpMyAdmin dari paket Debian"
[[ -f /etc/apache2/conf-available/phpmyadmin.conf ]] || fail "Konfigurasi Apache paket phpMyAdmin tidak ditemukan."
a2enconf phpmyadmin

log "Mengaktifkan layanan"
systemctl enable --now mariadb
systemctl enable --now apache2

log "Memeriksa konfigurasi Apache"
apachectl configtest
systemctl reload apache2

log "Memeriksa modul PHP yang diperlukan"
php -m | grep -qi '^mysqli$' || fail "Ekstensi mysqli tidak aktif."
php -m | grep -qi '^mbstring$' || fail "Ekstensi mbstring tidak aktif."

log "Instalasi paket selesai."
printf '%s\n' \
  "URL lokal: http://127.0.0.1/phpmyadmin/" \
  "URL publik: gunakan HTTPS dan batasi akses admin melalui VPN/firewall." \
  "Login: gunakan akun database yang sudah dibuat administrator." \
  "Catatan: installer tidak membuat akun database atau mengubah kata sandi root."

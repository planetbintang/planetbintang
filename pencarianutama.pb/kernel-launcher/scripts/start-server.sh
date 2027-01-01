#!/usr/bin/env bash
set -euo pipefail

AKAR="/workspace/kernel-launcher"
KONFIGURASI="${AKAR}/config/nginx-kernel-launcher.conf"
MESIN_PYTHON="${AKAR}/scripts/https-server.py"

if command -v nginx >/dev/null 2>&1 && command -v systemctl >/dev/null 2>&1 && [[ -f "$KONFIGURASI" ]] && { [[ "$(id -u)" -eq 0 ]] || command -v sudo >/dev/null 2>&1; }; then
  if [[ "$(id -u)" -eq 0 ]]; then
    PERINTAH_ADMIN=""
  else
    command -v sudo >/dev/null 2>&1 || { echo "Hak administrator diperlukan untuk mengaktifkan Nginx."; exit 1; }
    PERINTAH_ADMIN="sudo"
  fi
  $PERINTAH_ADMIN ln -sf "$KONFIGURASI" /etc/nginx/sites-available/kernel-launcher
  $PERINTAH_ADMIN ln -sf /etc/nginx/sites-available/kernel-launcher /etc/nginx/sites-enabled/kernel-launcher
  $PERINTAH_ADMIN nginx -t
  $PERINTAH_ADMIN systemctl enable --now nginx
  echo "Peladen Nginx aktif: https://kernel-launcher.local"
else
  [[ -f "$MESIN_PYTHON" ]] || { echo "Mesin HTTPS tidak ditemukan: $MESIN_PYTHON"; exit 1; }
  echo "Menjalankan peladen HTTPS Python pada port 8443."
  exec python3 "$MESIN_PYTHON"
fi

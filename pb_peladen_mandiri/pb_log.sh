#!/usr/bin/env sh
set -eu
PB_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
cd "$PB_DIR"

LAYANAN="${1:-pb_api}"
case "$LAYANAN" in
  pb_api|pb_basis_data) ;;
  *) echo "Layanan tidak dikenal. Pilih pb_api atau pb_basis_data."; exit 2 ;;
esac

docker compose --env-file .env logs --tail=200 --follow "$LAYANAN"

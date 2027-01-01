#!/usr/bin/env sh
set -eu
PB_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
cd "$PB_DIR"

echo "Menghentikan layanan aplikasi PB tanpa menghapus volume data..."
docker compose --env-file .env stop pb_api pb_basis_data
echo "Layanan berhenti. Data PostgreSQL tetap berada pada volume pb_data."

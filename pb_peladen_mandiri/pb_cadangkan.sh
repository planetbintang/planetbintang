#!/usr/bin/env sh
set -eu
PB_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
cd "$PB_DIR"

if [ ! -f .env ]; then
  echo "Berkas .env privat tidak ditemukan."
  exit 1
fi

TUJUAN="${1:-$PB_DIR/cadangan}"
mkdir -p "$TUJUAN"
NAMA="pb_pusat_$(date -u +%Y%m%dT%H%M%SZ).sql"
echo "Membuat cadangan PostgreSQL..."
docker compose --env-file .env exec -T pb_basis_data sh -c 'pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB"' > "$TUJUAN/$NAMA"
chmod 600 "$TUJUAN/$NAMA"
echo "Cadangan tersimpan: $TUJUAN/$NAMA"

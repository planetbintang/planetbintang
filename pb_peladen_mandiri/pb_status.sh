#!/usr/bin/env sh
set -eu
PB_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
cd "$PB_DIR"

echo "√ STATUS PELADEN PB"
if ! command -v docker >/dev/null 2>&1; then
  echo "Docker: belum tersedia"
  exit 1
fi

docker compose --env-file .env ps
echo ""
echo "Pemeriksaan API lokal:"
if command -v curl >/dev/null 2>&1; then
  curl --silent --show-error --fail http://127.0.0.1:"$(grep '^PB_PORT=' .env | cut -d= -f2 | tail -n 1)"/api/pb/status || true
  echo ""
else
  echo "curl belum tersedia."
fi

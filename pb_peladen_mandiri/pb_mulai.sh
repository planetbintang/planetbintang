#!/usr/bin/env sh
set -eu

PB_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
cd "$PB_DIR"

if [ ! -f .env ]; then
  echo "Konfigurasi .env privat belum tersedia."
  echo "Salin lingkungan.contoh menjadi .env lalu isi rahasia di mesin peladen."
  exit 1
fi

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker belum terpasang pada mesin ini."
  exit 1
fi

if ! docker compose version >/dev/null 2>&1; then
  echo "Docker Compose belum tersedia."
  exit 1
fi

echo "Memeriksa konfigurasi PB..."
docker compose --env-file .env config >/dev/null

echo "Membangun dan menyalakan layanan PB..."
docker compose --env-file .env up -d --build

echo "Menunggu API PB..."
jumlah=0
while [ "$jumlah" -lt 30 ]; do
  if curl --fail --silent http://127.0.0.1:"$(grep '^PB_PORT=' .env | cut -d= -f2 | tail -n 1)"/api/pb/status >/dev/null; then
    echo "API PB merespons pada mesin ini."
    exit 0
  fi
  jumlah=$((jumlah + 1))
  sleep 2
done

echo "API belum merespons. Periksa log dengan pb_log.sh."
exit 1

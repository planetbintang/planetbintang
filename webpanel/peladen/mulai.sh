#!/bin/sh
set -eu
: "${PANEL_TOKEN:?Atur PANEL_TOKEN sebelum menjalankan peladen}"
export PANEL_HOST="${PANEL_HOST:-127.0.0.1}"
export PANEL_PORT="${PANEL_PORT:-8787}"
node "$(dirname "$0")/peladen.mjs"

#!/bin/bash

set -e

PORT=4173
APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
URL="http://127.0.0.1:${PORT}/"

if ! curl -fsS "${URL}" >/dev/null 2>&1; then
    nohup python3 -m http.server "${PORT}" --bind 127.0.0.1 --directory "${APP_DIR}" \
        >/tmp/launcer-launcher.log 2>&1 &
    for _ in {1..20}; do
        if curl -fsS "${URL}" >/dev/null 2>&1; then
            break
        fi
        sleep 0.25
    done
fi

exec google-chrome --class=LauncerUtama --name=LauncerUtama \
    --app="${URL}" --disable-extensions --no-first-run --no-sandbox

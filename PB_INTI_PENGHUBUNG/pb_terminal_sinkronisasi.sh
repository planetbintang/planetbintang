#!/usr/bin/env bash
set -Eeuo pipefail

# PB_INTI_PENGHUBUNG √
# Peluncur terminal: kompilasi, sinkronisasi satu kali, atau layanan berkala.
# Tidak menjalankan perintah shell dari jarak jauh dan tidak mengubah repositori GitHub.

AKAR="${PB_AGENT_HOME:-$HOME/PB_INTI_PENGHUBUNG}"
BINER="$AKAR/pb_inti_penghubung"
LOG="$AKAR/pb_inti_penghubung.log"
PID="$AKAR/pb_inti_penghubung.pid"
SUMBER="https://github.com/planetbintang/planetbintang.pb.git"

butuh_rahasia() {
  [[ -n "${PB_GITHUB_TOKEN:-}" ]] || {
    echo "PB_GITHUB_TOKEN belum diatur pada terminal server."
    exit 2
  }
  [[ -n "${PB_ADMIN_KEY:-}" ]] || {
    echo "PB_ADMIN_KEY belum diatur pada terminal server."
    exit 2
  }
}

siapkan() {
  command -v git >/dev/null || { echo "git belum tersedia"; exit 3; }
  command -v go >/dev/null || { echo "Go belum tersedia"; exit 3; }
  if [[ ! -d "$AKAR/.git" ]]; then
    git clone --filter=blob:none --sparse --branch io "$SUMBER" "$AKAR"
    git -C "$AKAR" sparse-checkout set PB_INTI_PENGHUBUNG
  else
    git -C "$AKAR" fetch origin io
    git -C "$AKAR" checkout io
    git -C "$AKAR" pull --ff-only origin io
  fi
  cd "$AKAR/PB_INTI_PENGHUBUNG"
  go build -trimpath -ldflags="-s -w" -o "$BINER" .
}

sinkronkan() {
  butuh_rahasia
  siapkan
  "$BINER" --sekali
}

mulai() {
  butuh_rahasia
  siapkan
  if [[ -f "$PID" ]] && kill -0 "$(cat "$PID")" 2>/dev/null; then
    echo "Layanan PB sudah berjalan dengan PID $(cat "$PID")"
    exit 0
  fi
  "$BINER" --sekali
  nohup "$BINER" >>"$LOG" 2>&1 &
  echo "$!" > "$PID"
  sleep 2
  if kill -0 "$(cat "$PID")" 2>/dev/null; then
    echo "PB_INTI_PENGHUBUNG √ berjalan. Log: $LOG"
  else
    rm -f "$PID"
    echo "Layanan gagal dimulai. Periksa log: $LOG"
    exit 4
  fi
}

status() {
  if [[ -f "$PID" ]] && kill -0 "$(cat "$PID")" 2>/dev/null; then
    echo "AKTIF PID $(cat "$PID")"
    curl -fsS "http://127.0.0.1:${PB_PORT:-8787}/health" || true
  else
    echo "TIDAK AKTIF"
  fi
}

berhenti() {
  if [[ -f "$PID" ]]; then
    ID="$(cat "$PID")"
    if kill -0 "$ID" 2>/dev/null; then kill "$ID"; fi
    rm -f "$PID"
    echo "Permintaan berhenti dikirim."
  else
    echo "Layanan belum berjalan."
  fi
}

case "${1:-bantuan}" in
  siapkan) siapkan ;;
  sinkronkan) sinkronkan ;;
  mulai) mulai ;;
  status) status ;;
  berhenti) berhenti ;;
  bantuan|*)
    echo "Perintah: siapkan | sinkronkan | mulai | status | berhenti"
    ;;
esac

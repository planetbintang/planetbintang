#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONFIG_FILE="${KERNEL_LAUNCHER_CONFIG:-${SCRIPT_DIR}/../config/kernel-app-launcher.conf}"
DNS_ZONE="${DNS_ZONE_FILE:-${SCRIPT_DIR}/../config/dns-zone.conf}"
LOG_DIR="${KERNEL_LAUNCHER_LOG_DIR:-/var/log/kernel-launcher}"

log() {
  printf '[%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$1"
}

gagal() {
  log "GAGAL: $1"
  return 1
}

baca_nilai_ini() {
  local bagian_tujuan="$1"
  local kunci_tujuan="$2"
  awk -F '=' -v bagian_tujuan="$bagian_tujuan" -v kunci_tujuan="$kunci_tujuan" '
    function rapikan(teks) {
      gsub(/^[ \t]+|[ \t]+$/, "", teks)
      return teks
    }
    {
      baris = $0
      sub(/[;#].*$/, "", baris)
      if (baris ~ /^[ \t]*\[/) {
        nama_bagian = baris
        gsub(/[\[\] \t]/, "", nama_bagian)
        aktif = (nama_bagian == bagian_tujuan)
        next
      }
      if (aktif && index(baris, "=") > 0) {
        posisi = index(baris, "=")
        nama = rapikan(substr(baris, 1, posisi - 1))
        if (nama == kunci_tujuan) {
          print rapikan(substr(baris, posisi + 1))
          exit
        }
      }
    }
  ' "$CONFIG_FILE"
}

muat_konfigurasi() {
  if [[ ! -r "$CONFIG_FILE" ]]; then gagal "Berkas konfigurasi tidak dapat dibaca: $CONFIG_FILE"; return 1; fi
  if [[ ! -r "$DNS_ZONE" ]]; then gagal "Berkas zona DNS tidak dapat dibaca: $DNS_ZONE"; return 1; fi
  DAFTAR_LAYANAN="$(baca_nilai_ini services enabled_services)"
  MODUL_INTI="$(baca_nilai_ini kernel_integration kernel_module)"
  if [[ -z "$DAFTAR_LAYANAN" ]]; then gagal "Daftar layanan pada bagian [services] kosong."; return 1; fi
  if [[ -z "$MODUL_INTI" ]]; then gagal "Nama modul pada bagian [kernel_integration] kosong."; return 1; fi
}

health_check() {
  muat_konfigurasi || return 1
  log "Pemeriksaan berhasil. Modul inti: $MODUL_INTI."
  log "Daftar layanan terbaca: $DAFTAR_LAYANAN."
  return 0
}

start_services() {
  muat_konfigurasi || return 1
  mkdir -p "$LOG_DIR"
  log "Pengelola peluncuran Kernel App Launcher aktif."
  log "Modul inti terdaftar: $MODUL_INTI."
  IFS=',' read -r -a layanan <<< "$DAFTAR_LAYANAN"
  for nama_layanan in "${layanan[@]}"; do
    nama_layanan="${nama_layanan//[[:space:]]/}"
    [[ -n "$nama_layanan" ]] && log "Layanan terdaftar: $nama_layanan."
  done
  log "Konfigurasi awal berhasil dimuat; unit layanan dijalankan oleh pengelola layanan masing-masing."
}

stop_services() {
  log "Permintaan penghentian pengelola peluncuran diterima."
  log "Tidak ada proses layanan eksternal yang dihentikan oleh skrip ini."
}

case "${1:-start}" in
  start) start_services ;;
  stop) stop_services ;;
  restart) stop_services; start_services ;;
  status) health_check ;;
  *) printf 'Penggunaan: %s {start|stop|restart|status}\n' "$0"; exit 2 ;;
esac

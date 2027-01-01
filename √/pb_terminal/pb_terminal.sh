#!/bin/sh
# Terminal operasi PB dengan awalan pb_.
# Jalankan dari dalam salinan lokal repositori Git yang dipercaya.
set -eu

PB_NAMA="PB_TERMINAL"
PB_SIMBOL="√"
PB_CABANG_SAAT_INI=""
PB_AKAR=""
PB_BANTUAN() {
  printf '%s\n' "$PB_SIMBOL planetbintang — $PB_NAMA"
  printf '%s\n' "pb_bantuan              Menampilkan perintah"
  printf '%s\n' "pb_status               Memeriksa status Git"
  printf '%s\n' "pb_repositori_info      Menampilkan identitas repositori"
  printf '%s\n' "pb_repositori_daftar    Menampilkan remote yang terpasang"
  printf '%s\n' "pb_cabang_daftar        Menampilkan cabang lokal"
  printf '%s\n' "pb_riwayat              Menampilkan riwayat perubahan"
  printf '%s\n' "pb_perubahan            Menampilkan ringkasan perubahan"
  printf '%s\n' "pb_periksa              Menjalankan pemeriksaan aman"
  printf '%s\n' "pb_sinkronisasi_info    Menampilkan petunjuk sinkronisasi"
  printf '%s\n' "pb_laporan              Membuat ringkasan status"
}
PB_PASTIKAN_GIT() {
  if ! command -v git >/dev/null 2>&1; then
    printf '%s\n' "Kesalahan: Git tidak ditemukan." >&2
    return 1
  fi
  if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    printf '%s\n' "Kesalahan: jalankan dari dalam repositori Git." >&2
    return 1
  fi
  PB_AKAR=$(git rev-parse --show-toplevel)
  PB_CABANG_SAAT_INI=$(git branch --show-current)
}
pb_bantuan() { PB_BANTUAN; }
pb_status() {
  PB_PASTIKAN_GIT
  printf 'Akar: %s\nCabang: %s\n' "$PB_AKAR" "$PB_CABANG_SAAT_INI"
  git status --short --branch
}
pb_repositori_info() {
  PB_PASTIKAN_GIT
  printf 'Akar repositori: %s\n' "$PB_AKAR"
  printf 'Cabang aktif: %s\n' "$PB_CABANG_SAAT_INI"
  git rev-parse --show-prefix
}
pb_repositori_daftar() {
  PB_PASTIKAN_GIT
  git remote -v
}
pb_cabang_daftar() {
  PB_PASTIKAN_GIT
  git branch --list
}
pb_riwayat() {
  PB_PASTIKAN_GIT
  git log -10 --oneline --decorate
}
pb_perubahan() {
  PB_PASTIKAN_GIT
  git diff --stat
  git diff --cached --stat
}
pb_periksa() {
  PB_PASTIKAN_GIT
  printf '%s\n' "√ Pemeriksaan dasar"
  git status --short
  git diff --check
  git fsck --no-reflogs --unreachable
}
pb_sinkronisasi_info() {
  PB_PASTIKAN_GIT
  printf '%s\n' "Periksa status dan remote sebelum sinkronisasi."
  printf '%s\n' "Ambil perubahan dengan git fetch setelah meninjau remote."
  printf '%s\n' "Jangan gunakan push paksa atau hapus berkas otomatis."
  git remote -v
}
pb_laporan() {
  PB_PASTIKAN_GIT
  printf '%s\n' "√ LAPORAN REPOSITORI"
  printf 'Cabang: %s\n' "$PB_CABANG_SAAT_INI"
  git status --short --branch
  git log -1 --format='Komit terakhir: %h %s'
  git remote -v
}
PB_PERINTAH="${1:-pb_bantuan}"
case "$PB_PERINTAH" in
  pb_bantuan) pb_bantuan ;;
  pb_status) pb_status ;;
  pb_repositori_info) pb_repositori_info ;;
  pb_repositori_daftar) pb_repositori_daftar ;;
  pb_cabang_daftar) pb_cabang_daftar ;;
  pb_riwayat) pb_riwayat ;;
  pb_perubahan) pb_perubahan ;;
  pb_periksa) pb_periksa ;;
  pb_sinkronisasi_info) pb_sinkronisasi_info ;;
  pb_laporan) pb_laporan ;;
  *)
    printf 'Perintah tidak dikenal: %s\n' "$PB_PERINTAH" >&2
    PB_BANTUAN
    exit 2
    ;;
esac

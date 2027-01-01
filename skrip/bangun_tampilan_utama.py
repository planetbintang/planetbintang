#!/usr/bin/env python3
"""Bangun dokumen web dari sumber internal AEEA, REICSS, dan REICJS."""
from __future__ import annotations
import argparse
from pathlib import Path
import re

AKAR = Path(__file__).resolve().parents[1]
SUMBER = AKAR / "tampilan_utama.aeea"
GAYA = AKAR / "tampilan_utama.reicss"
NASKAH = AKAR / "tampilan_utama.reicjs"
KELUARAN = AKAR / "index.html"
POLA_BLOK = re.compile(r"{%\s*when\s+(\d+)\s*%}\s*{%\s*raw\s*%}(.*?){%\s*endraw\s*%}", re.S)
POLA_MUAT = re.compile(r"{%\s*include_relative\s+tampilan_utama\.(reicss|reicjs)\s+nomor=(\d+)\s*%}")

def baca_blok(jalur: Path) -> dict[int, str]:
    teks = jalur.read_text(encoding="utf-8")
    hasil = {}
    for cocok in POLA_BLOK.finditer(teks):
        nomor = int(cocok.group(1))
        if nomor in hasil:
            raise SystemExit(f"GAGAL: blok ganda {jalur.name} nomor {nomor}")
        hasil[nomor] = cocok.group(2).strip("\n")
    if not hasil:
        raise SystemExit(f"GAGAL: tidak ada blok pada {jalur.name}")
    return hasil

def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    for jalur in (SUMBER, GAYA, NASKAH):
        if not jalur.is_file():
            raise SystemExit(f"GAGAL: sumber {jalur.name} tidak ditemukan")
    dokumen = SUMBER.read_text(encoding="utf-8")
    blok_gaya = baca_blok(GAYA)
    blok_naskah = baca_blok(NASKAH)
    def muat(cocok):
        jenis, nomor_teks = cocok.group(1), int(cocok.group(2))
        kumpulan = blok_gaya if jenis == "reicss" else blok_naskah
        if nomor_teks not in kumpulan:
            raise SystemExit(f"GAGAL: blok {jenis} nomor {nomor_teks} tidak tersedia")
        return kumpulan[nomor_teks]
    hasil, jumlah = POLA_MUAT.subn(muat, dokumen)
    if jumlah != len(blok_gaya) + len(blok_naskah):
        raise SystemExit(f"GAGAL: jumlah pemuatan {jumlah} tidak cocok dengan jumlah blok")
    if "{% include_relative tampilan_utama." in hasil:
        raise SystemExit("GAGAL: masih ada pemanggilan sumber internal yang belum diproses")
    for pola, pesan in ((r"<!doctype\s+html", "deklarasi dokumen"),
                        (r"<html\b", "awal dokumen"), (r"</html\s*>", "akhir dokumen"),
                        (r"<body\b", "awal isi"), (r"</body\s*>", "akhir isi")):
        if not re.search(pola, hasil, re.I):
            raise SystemExit(f"GAGAL: {pesan} tidak lengkap")
    if args.check:
        if not KELUARAN.is_file() or KELUARAN.read_text(encoding="utf-8") != hasil:
            raise SystemExit("GAGAL: keluaran index.html tidak sesuai sumber internal")
        print("LULUS: AEEA, REICSS, dan REICJS cocok dengan hasil.")
        return 0
    KELUARAN.write_text(hasil, encoding="utf-8", newline="\n")
    print(f"BERHASIL: {len(blok_gaya)} blok gaya dan {len(blok_naskah)} blok skrip dibangun.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())

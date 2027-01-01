#!/usr/bin/env python3
"""Membangun folder kosakata berdasarkan daftar lema KBBI."""

from pathlib import Path
from urllib.request import urlopen
import re
import unicodedata

ALAMAT_SUMBER = "https://raw.githubusercontent.com/aryakdaniswara/kbbi-v6-wordlist/main/all_entries_v6.1.0.txt"
DIREKTORI_KATA = Path(__file__).resolve().parent
AWAL_NAMA = "√:"


def rapikan_kata(teks):
    kata = unicodedata.normalize("NFC", teks.strip())
    kata = re.sub(r"\s+", " ", kata)
    if not kata or len(kata) > 250 or not re.fullmatch(r"[\w\s]+", kata, re.UNICODE):
        return None
    if any(char.isdigit() for char in kata):
        return None
    return kata


def kelompok_kata(kata):
    huruf = kata[0].upper()
    return "KELOMPOK_" + huruf if "A" <= huruf <= "Z" else "KELOMPOK_LAINNYA"


def bangun():
    print("Mengambil daftar lema...")
    with urlopen(ALAMAT_SUMBER, timeout=120) as tanggapan:
        isi = tanggapan.read().decode("utf-8-sig")
    daftar = {}
    for baris in isi.splitlines():
        kata = rapikan_kata(baris)
        if kata:
            daftar[kata.upper()] = kata
    jumlah_baru = 0
    for nama, kata in sorted(daftar.items()):
        folder = DIREKTORI_KATA / kelompok_kata(kata) / (AWAL_NAMA + nama)
        folder.mkdir(parents=True, exist_ok=True)
        berkas = folder / "KETERANGAN.md"
        if not berkas.exists():
            berkas.write_text(
                "# " + kata + "\n\nKosakata Bahasa Indonesia dari daftar lema KBBI v6.1.0.\n"
                "Sumber daftar: " + ALAMAT_SUMBER + "\n",
                encoding="utf-8",
            )
            jumlah_baru += 1
    print("Jumlah lema: " + str(len(daftar)))
    print("Folder baru: " + str(jumlah_baru))


if __name__ == "__main__":
    bangun()

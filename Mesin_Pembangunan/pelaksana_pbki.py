#!/usr/bin/env python3
"""Mesin pelaksana mandiri untuk bahasa PBKI."""

import json
import re
import sys
from pathlib import Path


class KesalahanPBKI(Exception):
    """Kesalahan pemeriksaan atau pelaksanaan kode PBKI."""


def periksa_kode(teks):
    sumber = str(teks)
    if not re.search(r'^\s*situs\s+"[^"]+"\s*\{', sumber):
        raise KesalahanPBKI('Awali susunan dengan situs "Nama" {')
    if not re.search(r'fungsi\s+mulai\s*\(\s*\)\s*\{', sumber):
        raise KesalahanPBKI("Fungsi mulai() wajib tersedia.")
    tumpukan = []
    berpetik = False
    garis_miring = False
    for nomor, baris in enumerate(sumber.splitlines(), 1):
        berpetik = False
        garis_miring = False
        for tanda in baris:
            if tanda == '"' and not garis_miring:
                berpetik = not berpetik
            if not berpetik:
                if tanda in "({[":
                    tumpukan.append((tanda, nomor))
                elif tanda in ")}]":
                    pasangan = {")": "(", "}": "{", "]": "["}
                    if not tumpukan or tumpukan[-1][0] != pasangan[tanda]:
                        raise KesalahanPBKI("Pasangan tanda tidak sesuai pada baris " + str(nomor))
                    tumpukan.pop()
            garis_miring = tanda == "\\"
    if tumpukan:
        raise KesalahanPBKI("Tanda pembuka belum ditutup pada baris " + str(tumpukan[-1][1]))
    return True


def ambil_nilai(teks, nilai):
    sumber = teks.strip()
    if re.fullmatch(r'"(?:[^"\\]|\\.)*"', sumber):
        return json.loads(sumber)
    if sumber == "benar":
        return True
    if sumber == "salah":
        return False
    if re.fullmatch(r"-?\d+(?:\.\d+)?", sumber):
        return float(sumber) if "." in sumber else int(sumber)
    if sumber in nilai:
        return nilai[sumber]
    raise KesalahanPBKI("Nilai belum dikenal: " + sumber)


def jalankan(teks):
    periksa_kode(teks)
    nilai = {}
    keluaran = []
    komponen = []
    dalam_fungsi = False
    kedalaman = 0
    for nomor, baris_asli in enumerate(str(teks).splitlines(), 1):
        baris = baris_asli.strip()
        if not baris or baris.startswith("//"):
            continue
        if re.fullmatch(r"fungsi\s+mulai\s*\(\s*\)\s*\{", baris):
            dalam_fungsi = True
            kedalaman = 1
            continue
        if not dalam_fungsi:
            continue
        if baris == "}":
            kedalaman -= 1
            if kedalaman <= 0:
                dalam_fungsi = False
            continue
        if baris == "kembali;":
            break
        buat = re.fullmatch(r"(?:variabel|tetap)\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);", baris)
        if buat:
            nama, isi = buat.groups()
            if nama in nilai:
                raise KesalahanPBKI("Nama nilai dipakai berulang pada baris " + str(nomor))
            nilai[nama] = ambil_nilai(isi, nilai)
            continue
        tampil = re.fullmatch(r"tampilkan\s*\((.*)\)\s*;", baris)
        if tampil:
            keluaran.append(str(ambil_nilai(tampil.group(1), nilai)))
            continue
        gunakan = re.fullmatch(r'gunakan_komponen\s*\(\s*"([^"]+)"\s*\)\s*;', baris)
        if gunakan:
            komponen.append({"nama": gunakan.group(1), "sasaran": "keluaran"})
            continue
        pasang = re.fullmatch(r'pasang_komponen\s*\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\)\s*;', baris)
        if pasang:
            komponen.append({"nama": pasang.group(1), "sasaran": pasang.group(2)})
            continue
        if re.match(r"(judul|bahasa)\s*[:=]", baris):
            continue
        raise KesalahanPBKI("Perintah belum didukung pada baris " + str(nomor) + ": " + baris)
    return {
        "bahasa": "PBKI",
        "keadaan": "berhasil",
        "keluaran": keluaran,
        "komponen": komponen,
        "jumlah_baris": len(str(teks).splitlines()),
    }


def mulai():
    if len(sys.argv) < 2:
        sys.stderr.write("Gunakan: python pelaksana_pbki.py berkas.pbki\n")
        return 2
    jalur = Path(sys.argv[1])
    if not jalur.is_file():
        sys.stderr.write("Berkas PBKI tidak ditemukan.\n")
        return 2
    try:
        hasil = jalankan(jalur.read_text(encoding="utf-8"))
        sys.stdout.write(json.dumps(hasil, ensure_ascii=False, indent=2) + "\n")
        return 0
    except (KesalahanPBKI, OSError, ValueError) as kesalahan:
        sys.stderr.write("PBKI: " + str(kesalahan) + "\n")
        return 1


if __name__ == "__main__":
    raise SystemExit(mulai())

#!/usr/bin/env python3
"""Pembangun 1.500 komponen inti pola biner PB."""
from pathlib import Path
import json
import re

AKAR = Path("katalog_pattern/inti_biner")
JUMLAH_KELOMPOK = 30
PER_KELOMPOK = 50
JUMLAH_TOTAL = JUMLAH_KELOMPOK * PER_KELOMPOK
KELOMPOK = [
    "pusat", "simbol", "teks", "angka", "geometri", "garis",
    "arah", "navigasi", "kendali", "masukan", "keluaran", "data",
    "keamanan", "jaringan", "berkas", "folder", "aplikasi", "modul",
    "status", "waktu", "media", "warna", "ukuran", "pola",
    "matematika", "logika", "biner", "antarmuka", "perangkat", "integrasi"
]
SIMBOL = ["√", "○", "□", "△", "◇", "+", "×", "÷", "=", "→",
          "←", "↑", "↓", "↔", "⌂", "⌕", "⚙", "⌘", "●", "■"]
PALET = ["#73e0bd", "#8ab4ff", "#f6c177", "#d7aefb", "#ff9f9f"]

def aman(teks):
    """Ubah nama menjadi bentuk aman untuk nama berkas."""
    hasil = re.sub(r"[^a-z0-9_]+", "_", teks.lower())
    return hasil.strip("_") or "komponen"

def pola_biner(nomor, lebar=8):
    """Bentuk urutan bit deterministik yang dapat direproduksi."""
    nilai = (nomor * 2654435761) & 0xFFFFFFFF
    return format(nilai, "032b")

def bentuk_svg(nomor, kelompok, nama, bit):
    """Bangun SVG mandiri dengan identitas dan pola data biner."""
    warna = PALET[nomor % len(PALET)]
    simbol = SIMBOL[nomor % len(SIMBOL)]
    kolom = []
    for indeks, digit in enumerate(bit):
        x = 12 + (indeks % 8) * 12
        y = 18 + (indeks // 8) * 12
        isi = warna if digit == "1" else "#26384d"
        kolom.append(f'<rect x="{x}" y="{y}" width="8" height="8" rx="2" fill="{isi}"/>')
    garis = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img">',
        f'<title>{nama} {nomor:04d}</title>',
        f'<desc>Komponen {kelompok}, pola biner {bit}.</desc>',
        f'<metadata id="pb_identitas">PB-{nomor:04d}|{kelompok}|{bit}</metadata>',
        '<rect width="128" height="128" rx="18" fill="#071426"/>',
        f'<g aria-label="Pola biner {bit}">',
        *kolom,
        '<path d="M 8 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 17 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 26 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 35 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 44 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 53 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 62 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 71 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 80 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 89 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 98 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '<path d="M 107 8 V 72" stroke="#ffffff" stroke-opacity=".08" fill="none"/>',
        '</g>',
        f'<text x="64" y="100" text-anchor="middle" font-size="20" fill="{warna}">{simbol}</text>',
        f'<text x="64" y="118" text-anchor="middle" font-size="7" fill="#ffffff">PB-{nomor:04d}</text>',
        '</svg>'
    ]
    return "\n".join(garis) + "\n"

def buat_berkas():
    """Tulis 1.500 SVG dan indeks penghubung tanpa menghapus berkas lama."""
    AKAR.mkdir(parents=True, exist_ok=True)
    katalog = []
    nomor = 0
    for indeks_kelompok, kelompok in enumerate(KELOMPOK):
        tujuan = AKAR / kelompok
        tujuan.mkdir(parents=True, exist_ok=True)
        for urutan in range(1, PER_KELOMPOK + 1):
            nomor += 1
            bit = pola_biner(nomor)
            nama = f"PB_INTI_{nomor:04d}_{aman(kelompok)}_{urutan:02d}.svg"
            jalur = tujuan / nama
            isi = bentuk_svg(nomor, kelompok, f"Komponen {kelompok}", bit)
            jalur.write_text(isi, encoding="utf-8")
            katalog.append({
                "id": f"PB-{nomor:04d}",
                "kelompok": kelompok,
                "urutan": urutan,
                "biner": bit,
                "simbol": SIMBOL[nomor % len(SIMBOL)],
                "jalur": jalur.as_posix()
            })
    indeks = {
        "pusat": "√ PB INTI",
        "jumlah": len(katalog),
        "kelompok": KELOMPOK,
        "komponen": katalog
    }
    (AKAR / "PB_INDEKS_1500.json").write_text(
        json.dumps(indeks, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    baca = [
        "# PB INTI BINER √",
        "",
        "Katalog mandiri untuk 1.500 komponen SVG.",
        "",
        f"Jumlah komponen: {len(katalog)}",
        f"Jumlah kelompok: {len(KELOMPOK)}",
        "",
        "Indeks utama: PB_INDEKS_1500.json",
        "Setiap komponen memiliki identitas, kelompok, simbol, dan data biner.",
        "Seluruh berkas dibuat tanpa menghapus komponen yang sudah ada.",
        ""
    ]
    (AKAR / "PB_PETUNJUK_INTI.md").write_text("\n".join(baca), encoding="utf-8")
    print(f"√ Selesai: {len(katalog)} komponen dibuat di {AKAR}")

if __name__ == "__main__":
    buat_berkas()

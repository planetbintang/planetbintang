#!/usr/bin/env python3
"""Membangun dua ratus lima puluh ribu berkas resolusi internal PlanetBintang."""
from pathlib import Path
import hashlib
import itertools
import json

AKAR = Path("resolusi_internal")
KATA = [
"alam","angkasa","antariksa","bintang","bumi","cahaya","cakrawala","data",
"daya","digital","domain","ekosistem","energi","entitas","galaksi","gerbang",
"jaringan","katalog","kecerdasan","kendali","keamanan","komputasi","konfigurasi",
"layanan","logika","media","mesin","metadata","navigasi","node","operasi",
"orbit","perangkat","planet","proses","protokol","pusat","ruang","satelit",
"sistem","sumber","teknologi","transmisi","unit","virtual","wahana","wilayah"
]
EKSTENSI = [".REIC",".REICSS",".REICJS",".REICDB",".REICG",".AE",".EA",".AEEA",".IEJE",".NZ"]
SASARAN = 250000

def isi(kunci, nama, ekstensi):
    sidik = hashlib.sha256(kunci.encode("utf-8")).hexdigest()
    data = {
        "standar": "PLANETBINTANG_RESOLUSI_INTERNAL",
        "nama": nama,
        "jenis": ekstensi[1:],
        "status": "TERDAFTAR",
        "integrasi": ["INTI", "BACKEND", "FRONTEND", "DATABASE", "RUNTIME"],
        "resolusi": {"mode": "ADAPTIF", "rujukan": sidik},
        "bahasa": "INDONESIA"
    }
    return json.dumps(data, ensure_ascii=False, indent=2) + "\n"

def utama():
    AKAR.mkdir(parents=True, exist_ok=True)
    dibuat = 0
    for a, b, c, d in itertools.product(KATA, repeat=4):
        if dibuat >= SASARAN:
            break
        kunci = f"{a}_{b}_{c}_{d}"
        folder = AKAR / a
        folder.mkdir(parents=True, exist_ok=True)
        ekstensi = EKSTENSI[dibuat % len(EKSTENSI)]
        tujuan = folder / f"{b}_{c}_{d}{ekstensi}"
        if not tujuan.exists():
            tujuan.write_text(isi(kunci, kunci, ekstensi), encoding="utf-8")
        dibuat += 1
    if dibuat != SASARAN:
        raise SystemExit(f"Jumlah tidak sesuai: {dibuat}")
    berkas = [p for p in AKAR.rglob("*") if p.is_file()]
    if len(berkas) != SASARAN:
        raise SystemExit(f"Validasi gagal: ditemukan {len(berkas)} berkas")
    print(f"VALID: {len(berkas)} berkas resolusi dibuat.")

if __name__ == "__main__":
    utama()

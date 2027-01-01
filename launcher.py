#!/usr/bin/env python3
"""
LAUNCHER UNTUK PROTOKOL jenis://
File ini dipanggil oleh OS ketika user mengklik link jenis://...
"""

import sys
import webbrowser
import urllib.parse
import subprocess
import os

def main():
    if len(sys.argv) < 2:
        print("Usage: launcher.py <jenis://url>")
        return

    url = sys.argv[1]
    
    # Validasi protokol
    if not url.startswith("jenis://"):
        print(f"Error: URL harus dimulai dengan jenis://")
        return

    # Konversi jenis:// menjadi http://localhost:8080/
    # Contoh: jenis://localhost:8080/index.php -> http://localhost:8080/index.php
    # Atau: jenis:///index.php -> http://localhost:8080/index.php
    
    target_url = url.replace("jenis://", "http://localhost:8080/", 1)
    
    # Jika formatnya jenis:///path (tiga slash), hapus slash berlebih di awal path
    if url.startswith("jenis:///"):
        # Hapus 'jenis://' dan slash tambahan di depan path
        path_part = url[9:] # Hapus 'jenis:///'
        target_url = f"http://localhost:8080/{path_part}"
    
    print(f"🚀 Membuka {url}")
    print(f"   Redirect ke: {target_url}")
    
    # Buka di browser default
    webbrowser.open(target_url)

if __name__ == "__main__":
    main()

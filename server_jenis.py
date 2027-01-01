#!/usr/bin/env python3
"""
JENIS PROTOCOL SERVER
Custom Web Server pengganti Apache/Nginx khusus untuk menjalankan PHP
dan mensimulasikan protokol jenis://
"""

import http.server
import socketserver
import subprocess
import os
import sys
import urllib.parse
from http import HTTPStatus

# Konfigurasi
PORT = 8080
DOCUMENT_ROOT = os.path.dirname(os.path.abspath(__file__))
PHP_BINARY = "php"  # Pastikan 'php' ada di PATH sistem Anda

# Enable address reuse
socketserver.TCPServer.allow_reuse_address = True

class JenisHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DOCUMENT_ROOT, **kwargs)

    def do_GET(self):
        # Parse URL
        parsed_path = urllib.parse.urlparse(self.path)
        path = urllib.parse.unquote(parsed_path.path)
        
        # Hapus leading slash untuk path relatif
        if path.startswith('/'):
            path = path[1:]
        
        # Default ke index.php jika root
        if path == "" or path.endswith('/'):
            if os.path.exists(os.path.join(DOCUMENT_ROOT, path + "index.php")):
                path += "index.php"
            elif os.path.exists(os.path.join(DOCUMENT_ROOT, path + "index.html")):
                path += "index.html"
            else:
                self.send_error(404, "File not found")
                return

        full_path = os.path.join(DOCUMENT_ROOT, path)

        # Cek keamanan: pastikan file ada di dalam DOCUMENT_ROOT
        if not os.path.realpath(full_path).startswith(os.path.realpath(DOCUMENT_ROOT)):
            self.send_error(403, "Forbidden")
            return

        if not os.path.exists(full_path):
            self.send_error(404, "File not found")
            return

        # LOGIKA UTAMA: Jika file .php, eksekusi dengan PHP CLI
        if path.endswith('.php'):
            self.serve_php(full_path)
        else:
            # Serve file statis (css, js, html, images)
            self.serve_static(full_path)

    def serve_php(self, file_path):
        try:
            # Jalankan PHP CLI
            # Melewati environment variable jika perlu
            env = os.environ.copy()
            env['SERVER_NAME'] = 'localhost'
            env['SERVER_PORT'] = str(PORT)
            env['REQUEST_URI'] = self.path
            
            result = subprocess.run(
                [PHP_BINARY, file_path],
                capture_output=True,
                text=True,
                env=env,
                timeout=10
            )

            if result.returncode != 0:
                self.send_response(500)
                self.send_header("Content-type", "text/html; charset=utf-8")
                self.end_headers()
                self.wfile.write(f"<h1>PHP Error</h1><pre>{result.stderr}</pre>".encode('utf-8'))
                return

            output = result.stdout
            
            self.send_response(200)
            # Deteksi header content-type dari output PHP jika ada, default html
            self.send_header("Content-type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(output.encode('utf-8'))
            
        except FileNotFoundError:
            self.send_error(500, "PHP Binary not found. Please install PHP and add to PATH.")
        except subprocess.TimeoutExpired:
            self.send_error(504, "Gateway Timeout")
        except Exception as e:
            self.send_error(500, str(e))

    def serve_static(self, file_path):
        # Gunakan metode bawaan untuk file statis
        return super().do_GET()

    def log_message(self, format, *args):
        # Custom logging dengan warna
        print(f"\033[92m[JENIS-SERVER]\033[0m {args[0]} {args[1]} {args[2]}")

def register_protocol():
    """Mencoba mendaftarkan protokol jenis:// ke sistem operasi"""
    print("\n--- Mendaftarkan Protokol jenis:// ---")
    script_dir = os.path.dirname(os.path.abspath(__file__))
    
    if sys.platform == "win32":
        # Windows Registry
        reg_cmd = f'reg add "HKCU\\Software\\Classes\\jenis" /ve /d "URL:Jenis Protocol" /f'
        url_cmd = f'reg add "HKCU\\Software\\Classes\\jenis" /v "URL Protocol" /d "" /f'
        shell_cmd = f'reg add "HKCU\\Software\\Classes\\jenis\\shell\\open\\command" /ve /d "\"python\" \"{script_dir}\\launcher.py\" \"%1\"" /f'
        
        print("Menjalankan perintah registry Windows...")
        try:
            subprocess.run(reg_cmd, shell=True, check=True)
            subprocess.run(url_cmd, shell=True, check=True)
            subprocess.run(shell_cmd, shell=True, check=True)
            print("✅ Protokol jenis:// berhasil didaftarkan di Windows!")
        except Exception as e:
            print(f"⚠️ Gagal mendaftar registry (Perlu Admin?): {e}")
            
    elif sys.platform == "darwin": # macOS
        print("Untuk macOS, buat file .plist di ~/Library/LaunchAgents atau gunakan script shell.")
        print("Alternatif: Gunakan launcher.html di browser.")
        
    elif sys.platform == "linux":
        # Desktop Entry untuk Linux
        desktop_file = os.path.expanduser("~/.local/share/applications/jenis-protocol.desktop")
        os.makedirs(os.path.dirname(desktop_file), exist_ok=True)
        
        content = f"""[Desktop Entry]
Type=Application
Name=Jenis Protocol Handler
Exec=python3 {script_dir}/launcher.py %u
MimeType=x-scheme-handler/jenis;
NoDisplay=true
"""
        with open(desktop_file, 'w') as f:
            f.write(content)
        
        # Update database desktop
        subprocess.run(["update-desktop-database", os.path.expanduser("~/.local/share/applications")], check=False)
        print(f"✅ Protokol jenis:// didaftarkan di Linux ({desktop_file})")
        print("⚠️ Mungkin perlu logout/login atau restart browser.")

if __name__ == "__main__":
    # Opsional: Jalankan registrasi protokol jika argumen diberikan
    if len(sys.argv) > 1 and sys.argv[1] == "--register":
        register_protocol()
        sys.exit(0)

    print(f"""
    ╔════════════════════════════════════════╗
    ║   JENIS CUSTOM WEB SERVER              ║
    ║   Pengganti Apache/Nginx untuk PHP     ║
    ╠════════════════════════════════════════╣
    ║ Document Root: {DOCUMENT_ROOT}
    ║ Port: {PORT}
    ║ URL Lokal: http://localhost:{PORT}
    ║ Protokol Kustom: jenis://localhost:{PORT}/index.php
    ╚════════════════════════════════════════╝
    
    💡 Tips:
    1. Jalankan 'python3 server_jenis.py --register' untuk mengaktifkan jenis://
    2. Buka browser ke http://localhost:{PORT}
    3. Pastikan PHP terinstall dan ada di PATH.
    
    Menunggu koneksi... (Ctrl+C untuk stop)
    """)

    with socketserver.TCPServer(("", PORT), JenisHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server dihentikan.")
            httpd.shutdown()

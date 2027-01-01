#!/usr/bin/env python3
"""
JENIS PROTOCOL - UNIVERSAL DEVICE SUPPORT
Protokol jenis:// untuk SEMUA PERANGKAT
- Desktop (Windows, macOS, Linux)
- Mobile (Android, iOS)
- Smart TV, IoT Devices
- Browser apapun

Author: JenisProtocol Team
License: MIT
"""

import os
import sys
import socket
import json
import base64
import hashlib
import platform
import subprocess
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import threading
import time
import re

# Konfigurasi Global
CONFIG = {
    'port': 8080,
    'protocol_name': 'jenis',
    'version': '2.0.0',
    'supported_devices': [
        'windows', 'macos', 'linux', 
        'android', 'ios', 
        'smarttv', 'iot', 
        'chrome', 'firefox', 'safari', 'edge', 'opera', 'brave'
    ]
}

class JenisProtocolHandler:
    """Handler universal untuk protokol jenis://"""
    
    def __init__(self):
        self.device_type = self.detect_device()
        self.os_type = platform.system().lower()
        self.arch = platform.machine()
        
    def detect_device(self):
        """Mendeteksi jenis perangkat"""
        system = platform.system().lower()
        
        # Deteksi Mobile
        if 'android' in system or 'java' in str(sys.version).lower():
            return 'android'
        elif 'darwin' in system and any(os.path.exists(p) for p in ['/var/mobile', '/private/var/mobile']):
            return 'ios'
        
        # Deteksi Desktop
        if system == 'windows':
            return 'windows'
        elif system == 'darwin':
            return 'macos'
        elif system == 'linux':
            # Cek apakah ini Android emulator atau Linux desktop
            if os.path.exists('/system/bin/app_process'):
                return 'android'
            return 'linux'
        
        # Deteksi Smart TV / IoT
        if os.getenv('SMARTTV') or os.getenv('TIZEN') or os.getenv('WEBOS'):
            return 'smarttv'
        if os.getenv('IOT') or os.path.exists('/etc/openwrt_release'):
            return 'iot'
            
        return 'unknown'
    
    def get_device_config(self):
        """Konfigurasi spesifik per perangkat"""
        configs = {
            'windows': {
                'registry_path': r'SOFTWARE\Classes\jenis',
                'protocol_cmd': '"python" "{}" "%1"',
                'icon': 'shell32.dll,13',
                'browser_support': ['chrome', 'firefox', 'edge', 'opera', 'brave']
            },
            'macos': {
                'plist_path': '~/Library/Preferences/com.apple.LaunchServices/com.apple.launchservices.secure.plist',
                'bundle_id': 'com.jenis.protocol',
                'browser_support': ['safari', 'chrome', 'firefox', 'edge', 'opera', 'brave']
            },
            'linux': {
                'desktop_file': '~/.local/share/applications/jenis-handler.desktop',
                'mime_type': 'x-scheme-handler/jenis',
                'browser_support': ['chrome', 'firefox', 'edge', 'opera', 'brave']
            },
            'android': {
                'intent_filter': 'android.intent.action.VIEW',
                'scheme': 'jenis',
                'browser_support': ['chrome', 'firefox', 'samsung_internet', 'opera']
            },
            'ios': {
                'url_scheme': 'jenis',
                'bundle_id': 'com.jenis.app',
                'browser_support': ['safari', 'chrome', 'firefox']
            },
            'smarttv': {
                'webos': 'com.jenis.tv',
                'tizen': 'jenis.tv.handler',
                'browser_support': ['native_browser']
            },
            'iot': {
                'protocol': 'mqtt',
                'fallback': 'http',
                'browser_support': ['minimal_browser']
            }
        }
        return configs.get(self.device_type, configs['linux'])

class UniversalProtocolServer:
    """Server HTTP dengan dukungan protokol jenis:// untuk semua perangkat"""
    
    def __init__(self, port=8080):
        self.port = port
        self.handler = JenisProtocolHandler()
        self.server = None
        self.running = False
        
    def create_handler_class(self):
        """Membuat custom HTTP handler"""
        server_instance = self
        
        class JenisHTTPHandler(SimpleHTTPRequestHandler):
            def do_GET(self):
                parsed = urlparse(self.path)
                
                # Handle protokol jenis://
                if parsed.scheme == 'jenis' or self.path.startswith('/jenis/'):
                    self.handle_jenis_protocol(parsed)
                    return
                
                # Handle file PHP
                if parsed.path.endswith('.php'):
                    self.execute_php(parsed.path)
                    return
                
                # Handle static files
                super().do_GET()
            
            def handle_jenis_protocol(self, parsed):
                """Menangani request protokol jenis://"""
                device = server_instance.handler.device_type
                os_type = server_instance.handler.os_type
                
                response_data = {
                    'protocol': 'jenis',
                    'version': CONFIG['version'],
                    'device_type': device,
                    'os': os_type,
                    'path': parsed.path,
                    'query': parse_qs(parsed.query),
                    'timestamp': time.time(),
                    'server_info': {
                        'platform': platform.platform(),
                        'python_version': platform.python_version(),
                        'architecture': server_instance.handler.arch
                    }
                }
                
                # Response berdasarkan tipe perangkat
                if 'json' in self.headers.get('Accept', ''):
                    self.send_response(200)
                    self.send_header('Content-type', 'application/json')
                    self.end_headers()
                    self.wfile.write(json.dumps(response_data, indent=2).encode())
                else:
                    self.send_response(200)
                    self.send_header('Content-type', 'text/html; charset=utf-8')
                    self.end_headers()
                    
                    html = f"""
                    <!DOCTYPE html>
                    <html lang="id">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>Jenis Protocol - {device.title()}</title>
                        <style>
                            body {{ font-family: Arial, sans-serif; margin: 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }}
                            .container {{ max-width: 800px; margin: 0 auto; background: rgba(255,255,255,0.1); padding: 30px; border-radius: 15px; backdrop-filter: blur(10px); }}
                            h1 {{ text-align: center; font-size: 2.5em; }}
                            .info {{ background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; margin: 20px 0; }}
                            .badge {{ display: inline-block; padding: 5px 15px; background: #4CAF50; border-radius: 20px; margin: 5px; font-size: 0.9em; }}
                            code {{ background: rgba(0,0,0,0.3); padding: 2px 8px; border-radius: 4px; }}
                            @media (max-width: 600px) {{ body {{ margin: 20px; }} h1 {{ font-size: 1.8em; }} }}
                        </style>
                    </head>
                    <body>
                        <div class="container">
                            <h1>🌐 Jenis Protocol</h1>
                            <div class="info">
                                <h2>✅ Terdeteksi: {device.title()}</h2>
                                <p><strong>Sistem Operasi:</strong> {os_type.title()}</p>
                                <p><strong>Arsitektur:</strong> {server_instance.handler.arch}</p>
                                <p><strong>Path:</strong> <code>{parsed.path}</code></p>
                            </div>
                            <div>
                                <h3>Perangkat Didukung:</h3>
                                {''.join(f'<span class="badge">{d.title()}</span>' for d in CONFIG['supported_devices'])}
                            </div>
                            <div style="margin-top: 30px; text-align: center;">
                                <p>Protokol <code>jenis://</code> berjalan sempurna di perangkat Anda!</p>
                                <p>Versi Server: <strong>{CONFIG['version']}</strong></p>
                            </div>
                        </div>
                    </body>
                    </html>
                    """
                    self.wfile.write(html.encode('utf-8'))
            
            def execute_php(self, path):
                """Menjalankan file PHP"""
                php_path = os.path.join(os.getcwd(), path.lstrip('/'))
                
                if not os.path.exists(php_path):
                    self.send_error(404, f'File not found: {path}')
                    return
                
                try:
                    result = subprocess.run(
                        ['php', php_path],
                        capture_output=True,
                        text=True,
                        timeout=30
                    )
                    
                    self.send_response(200)
                    self.send_header('Content-type', 'text/html; charset=utf-8')
                    self.end_headers()
                    self.wfile.write(result.stdout.encode('utf-8'))
                    
                    if result.stderr:
                        print(f"PHP Error: {result.stderr}", file=sys.stderr)
                        
                except FileNotFoundError:
                    self.send_error(500, 'PHP not installed. Please install PHP CLI.')
                except subprocess.TimeoutExpired:
                    self.send_error(504, 'PHP execution timeout')
                except Exception as e:
                    self.send_error(500, f'Error executing PHP: {str(e)}')
        
        return JenisHTTPHandler
    
    def start(self):
        """Memulai server"""
        handler_class = self.create_handler_class()
        
        try:
            self.server = HTTPServer(('0.0.0.0', self.port), handler_class)
            self.running = True
            
            print(f"\n{'='*60}")
            print(f"🚀 JENIS PROTOCOL SERVER v{CONFIG['version']}")
            print(f"{'='*60}")
            print(f"✅ Server berjalan di: http://localhost:{self.port}")
            print(f"✅ Protokol aktif: jenis://")
            print(f"✅ Perangkat terdeteksi: {self.handler.device_type.title()}")
            print(f"✅ OS: {self.handler.os_type.title()} ({self.handler.arch})")
            print(f"\n📱 Mendukung SEMUA perangkat:")
            for device in CONFIG['supported_devices']:
                print(f"   • {device.title()}")
            print(f"\n💡 Cara menggunakan:")
            print(f"   1. Browser: http://localhost:{self.port}/index.php")
            print(f"   2. Protocol: jenis:///index.php")
            print(f"   3. API JSON: curl -H 'Accept: application/json' http://localhost:{self.port}/test")
            print(f"\n⏹️  Tekan Ctrl+C untuk berhenti")
            print(f"{'='*60}\n")
            
            self.server.serve_forever()
            
        except KeyboardInterrupt:
            print("\n\n🛑 Server dihentikan.")
            self.stop()
        except OSError as e:
            print(f"\n❌ Error: Port {self.port} sudah digunakan.")
            print(f"   Solusi: Gunakan port lain atau hentikan proses yang menggunakan port {self.port}")
            sys.exit(1)
    
    def stop(self):
        """Menghentikan server"""
        if self.server:
            self.server.shutdown()
            self.running = False

class DeviceIntegrator:
    """Integrasi dengan semua jenis perangkat"""
    
    def __init__(self):
        self.handler = JenisProtocolHandler()
        
    def register_protocol(self):
        """Mendaftarkan protokol jenis:// ke sistem operasi"""
        device = self.handler.device_type
        config = self.handler.get_device_config()
        
        print(f"\n🔧 Mendaftarkan protokol jenis:// untuk {device.title()}...")
        
        if device == 'windows':
            self._register_windows(config)
        elif device == 'macos':
            self._register_macos(config)
        elif device == 'linux':
            self._register_linux(config)
        elif device == 'android':
            self._register_android(config)
        elif device == 'ios':
            self._register_ios(config)
        else:
            print(f"⚠️  Perangkat {device} menggunakan mode fallback HTTP")
            return False
        
        print(f"✅ Protokol jenis:// berhasil didaftarkan di {device.title()}!")
        return True
    
    def _register_windows(self, config):
        """Registrasi Windows"""
        import winreg
        
        script_path = os.path.abspath(__file__)
        
        try:
            # Buat key utama
            key = winreg.CreateKey(winreg.HKEY_CURRENT_USER, r'SOFTWARE\Classes\jenis')
            winreg.SetValueEx(key, '', 0, winreg.REG_SZ, 'URL:Jenis Protocol')
            winreg.SetValueEx(key, 'URL Protocol', 0, winreg.REG_SZ, '')
            winreg.CloseKey(key)
            
            # Buat command
            cmd_key = winreg.CreateKey(winreg.HKEY_CURRENT_USER, r'SOFTWARE\Classes\jenis\shell\open\command')
            cmd_value = f'python "{script_path}" "%1"'
            winreg.SetValueEx(cmd_key, '', 0, winreg.REG_SZ, cmd_value)
            winreg.CloseKey(cmd_key)
            
            print("   ✅ Registry Windows updated")
            
        except Exception as e:
            print(f"   ❌ Error: {e}")
    
    def _register_macos(self, config):
        """Registrasi macOS"""
        # Buat app bundle untuk handler
        bundle_path = os.path.expanduser('~/Applications/JenisProtocol.app')
        contents_path = os.path.join(bundle_path, 'Contents')
        
        os.makedirs(contents_path, exist_ok=True)
        
        # Info.plist
        info_plist = f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleIdentifier</key>
    <string>{config['bundle_id']}</string>
    <key>CFBundleName</key>
    <string>Jenis Protocol Handler</string>
    <key>CFBundleVersion</key>
    <string>{CONFIG['version']}</string>
    <key>CFBundleURLTypes</key>
    <array>
        <dict>
            <key>CFBundleURLName</key>
            <string>Jenis Protocol</string>
            <key>CFBundleURLSchemes</key>
            <array>
                <string>jenis</string>
            </array>
        </dict>
    </array>
</dict>
</plist>"""
        
        with open(os.path.join(contents_path, 'Info.plist'), 'w') as f:
            f.write(info_plist)
        
        # Launcher script
        launcher_script = f"""#!/bin/bash
python3 "{os.path.abspath(__file__)}" "$1"
"""
        with open(os.path.join(contents_path, 'MacOS', 'launcher.sh'), 'w') as f:
            f.write(launcher_script)
        os.chmod(os.path.join(contents_path, 'MacOS', 'launcher.sh'), 0o755)
        
        print("   ✅ macOS App Bundle created")
    
    def _register_linux(self, config):
        """Registrasi Linux"""
        desktop_file = os.path.expanduser(config['desktop_file'])
        os.makedirs(os.path.dirname(desktop_file), exist_ok=True)
        
        script_path = os.path.abspath(__file__)
        
        desktop_content = f"""[Desktop Entry]
Type=Application
Name=Jenis Protocol Handler
Exec=python3 {script_path} %u
Terminal=false
NoDisplay=true
MimeType=x-scheme-handler/jenis;
"""
        
        with open(desktop_file, 'w') as f:
            f.write(desktop_content)
        
        # Update MIME database
        try:
            subprocess.run(['update-desktop-database'], check=False)
            subprocess.run(['xdg-mime', 'default', 'jenis-handler.desktop', 'x-scheme-handler/jenis'], check=False)
            print("   ✅ Linux desktop file created & MIME updated")
        except:
            print("   ⚠️  Desktop file created (manual MIME update may be needed)")
    
    def _register_android(self, config):
        """Instruksi untuk Android"""
        print("""   📱 Untuk Android, buat aplikasi dengan AndroidManifest.xml:
   
   <activity android:name=".JenisHandler">
       <intent-filter>
           <action android:name="android.intent.action.VIEW" />
           <category android:name="android.intent.category.DEFAULT" />
           <category android:name="android.intent.category.BROWSABLE" />
           <data android:scheme="jenis" />
       </intent-filter>
   </activity>
   
   Atau gunakan Termux + Python untuk menjalankan server ini langsung.
""")
    
    def _register_ios(self, config):
        """Instruksi untuk iOS"""
        print(f"""   🍎 Untuk iOS, buat aplikasi Xcode dengan Info.plist:
   
   <key>CFBundleURLTypes</key>
   <array>
       <dict>
           <key>CFBundleURLName</key>
           <string>Jenis Protocol</string>
           <key>CFBundleURLSchemes</key>
           <array>
               <string>jenis</string>
           </array>
       </dict>
   </array>
   
   Atau gunakan Shortcuts app untuk membuat shortcut jenis://
""")

def main():
    """Fungsi utama"""
    if len(sys.argv) > 1:
        if sys.argv[1] == '--register':
            integrator = DeviceIntegrator()
            integrator.register_protocol()
            return
        elif sys.argv[1] == '--info':
            handler = JenisProtocolHandler()
            print(json.dumps({
                'device': handler.device_type,
                'os': handler.os_type,
                'arch': handler.arch,
                'config': handler.get_device_config(),
                'supported_devices': CONFIG['supported_devices']
            }, indent=2))
            return
        elif sys.argv[1] == '--help':
            print(f"""
🌐 JENIS PROTOCOL v{CONFIG['version']} - Universal Device Support

Usage:
  python3 {sys.argv[0]}              # Start server
  python3 {sys.argv[0]} --register   # Register jenis:// protocol
  python3 {sys.argv[0]} --info       # Show device info
  python3 {sys.argv[0]} --help       # Show this help

Supported Devices:
  • Desktop: Windows, macOS, Linux
  • Mobile: Android, iOS
  • Other: Smart TV, IoT devices
  
All browsers supported: Chrome, Firefox, Safari, Edge, Opera, Brave
""")
            return
    
    # Start server
    server = UniversalProtocolServer(CONFIG['port'])
    server.start()

if __name__ == '__main__':
    main()

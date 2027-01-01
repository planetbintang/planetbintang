#!/usr/bin/env python3
"""
Jenis Protocol Handler - Universal Browser Integration
Mengintegrasikan protokol `jenis://` ke semua browser utama:
- Google Chrome / Chromium
- Mozilla Firefox
- Microsoft Edge
- Safari (macOS)
- Opera
- Brave

Cara Kerja:
1. Mendaftarkan protokol `jenis://` ke sistem operasi
2. Membuat file konfigurasi untuk setiap browser
3. Saat user klik link `jenis://`, browser akan membuka aplikasi handler
"""

import os
import sys
import platform
import subprocess
import json
import webbrowser
from pathlib import Path

class JenisBrowserIntegrator:
    def __init__(self):
        self.system = platform.system()
        self.protocol_name = "jenis"
        self.handler_script = os.path.abspath(__file__)
        self.server_url = "http://localhost:8080"
        
        # Deteksi lokasi browser
        self.browsers = self.detect_browsers()
        
    def detect_browsers(self):
        """Mendeteksi browser yang terinstall di sistem"""
        browsers = {}
        
        if self.system == "Windows":
            # Windows paths
            program_files = os.environ.get('PROGRAMFILES', 'C:\\Program Files')
            program_files_x86 = os.environ.get('PROGRAMFILES(X86)', 'C:\\Program Files (x86)')
            
            browser_paths = {
                'chrome': [
                    f"{program_files}\\Google\\Chrome\\Application\\chrome.exe",
                    f"{program_files_x86}\\Google\\Chrome\\Application\\chrome.exe"
                ],
                'firefox': [
                    f"{program_files}\\Mozilla Firefox\\firefox.exe",
                    f"{program_files_x86}\\Mozilla Firefox\\firefox.exe"
                ],
                'edge': [
                    f"{program_files}\\Microsoft\\Edge\\Application\\msedge.exe",
                    f"{program_files_x86}\\Microsoft\\Edge\\Application\\msedge.exe"
                ],
                'opera': [
                    f"{program_files}\\Opera\\opera.exe",
                    f"{program_files_x86}\\Opera\\opera.exe"
                ],
                'brave': [
                    f"{program_files}\\BraveSoftware\\Brave-Browser\\Application\\brave.exe",
                    f"{program_files_x86}\\BraveSoftware\\Brave-Browser\\Application\\brave.exe"
                ]
            }
            
            for name, paths in browser_paths.items():
                for path in paths:
                    if os.path.exists(path):
                        browsers[name] = path
                        break
                        
        elif self.system == "Darwin":  # macOS
            mac_paths = {
                'chrome': '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
                'firefox': '/Applications/Firefox.app/Contents/MacOS/firefox',
                'safari': '/Applications/Safari.app/Contents/MacOS/Safari',
                'edge': '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
                'opera': '/Applications/Opera.app/Contents/MacOS/Opera',
                'brave': '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'
            }
            
            for name, path in mac_paths.items():
                if os.path.exists(path):
                    browsers[name] = path
                    
        elif self.system == "Linux":
            linux_commands = {
                'chrome': ['google-chrome', 'chromium', 'chromium-browser'],
                'firefox': ['firefox', 'firefox-esr'],
                'edge': ['microsoft-edge-stable', 'microsoft-edge-beta', 'microsoft-edge-dev'],
                'opera': ['opera'],
                'brave': ['brave-browser', 'brave']
            }
            
            for name, commands in linux_commands.items():
                for cmd in commands:
                    try:
                        result = subprocess.run(['which', cmd], capture_output=True, text=True)
                        if result.returncode == 0:
                            browsers[name] = result.stdout.strip()
                            break
                    except:
                        continue
        
        return browsers
    
    def register_protocol_windows(self):
        """Daftarkan protokol jenis:// di Windows Registry"""
        import winreg
        
        print("🔧 Mendaftarkan protokol jenis:// ke Windows Registry...")
        
        try:
            # Buat key utama
            key = winreg.CreateKey(winreg.HKEY_CURRENT_USER, 
                                  f"Software\\Classes\\{self.protocol_name}")
            
            # Set default value
            winreg.SetValueEx(key, "", 0, winreg.REG_SZ, "URL:Jenis Protocol")
            winreg.SetValueEx(key, "URL Protocol", 0, winreg.REG_SZ, "")
            
            # Buat subkey command
            command_key = winreg.CreateKey(key, "shell\\open\\command")
            
            # Dapatkan path Python saat ini
            python_exe = sys.executable
            script_path = os.path.abspath(__file__)
            
            # Set command untuk menjalankan handler
            command = f'"{python_exe}" "{script_path}" --handle "%1"'
            winreg.SetValueEx(command_key, "", 0, winreg.REG_SZ, command)
            
            winreg.CloseKey(command_key)
            winreg.CloseKey(key)
            
            print("✅ Protokol jenis:// berhasil didaftarkan di Windows!")
            return True
            
        except Exception as e:
            print(f"❌ Error mendaftarkan protokol: {e}")
            return False
    
    def register_protocol_macos(self):
        """Daftarkan protokol jenis:// di macOS menggunakan .app bundle"""
        print("🔧 Mendaftarkan protokol jenis:// di macOS...")
        
        app_name = "JenisProtocolHandler.app"
        app_path = Path.home() / "Applications" / app_name
        
        # Buat struktur .app
        contents_dir = app_path / "Contents"
        macos_dir = contents_dir / "MacOS"
        resources_dir = contents_dir / "Resources"
        
        contents_dir.mkdir(parents=True, exist_ok=True)
        macos_dir.mkdir(exist_ok=True)
        resources_dir.mkdir(exist_ok=True)
        
        # Buat Info.plist
        info_plist = f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleIdentifier</key>
    <string>com.jenisprotocol.handler</string>
    <key>CFBundleName</key>
    <string>Jenis Protocol Handler</string>
    <key>CFBundleExecutable</key>
    <string>launcher</string>
    <key>CFBundleIconFile</key>
    <string>icon.icns</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>CFBundleVersion</key>
    <string>1.0</string>
    <key>LSMinimumSystemVersion</key>
    <string>10.10</string>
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
        
        with open(contents_dir / "Info.plist", "w") as f:
            f.write(info_plist)
        
        # Buat launcher script
        launcher_script = f"""#!/bin/bash
# Jenis Protocol Launcher for macOS
python3 "{os.path.abspath(__file__)}" --handle "$1"
"""
        
        with open(macos_dir / "launcher", "w") as f:
            f.write(launcher_script)
        
        os.chmod(macos_dir / "launcher", 0o755)
        
        print(f"✅ Aplikasi handler dibuat di: {app_path}")
        print("ℹ️  Buka aplikasi sekali untuk mendaftarkan protokol, lalu tutup.")
        print("ℹ️  Atau gunakan perintah: open {app_path}")
        
        return True
    
    def register_protocol_linux(self):
        """Daftarkan protokol jenis:// di Linux menggunakan desktop entry"""
        print("🔧 Mendaftarkan protokol jenis:// di Linux...")
        
        desktop_file = f"""[Desktop Entry]
Type=Application
Name=Jenis Protocol Handler
Exec={sys.executable} {os.path.abspath(__file__)} --handle %u
MimeType=x-scheme-handler/jenis;
NoDisplay=true
"""
        
        # Simpan ke lokasi desktop entry
        desktop_path = Path.home() / ".local" / "share" / "applications"
        desktop_path.mkdir(parents=True, exist_ok=True)
        
        desktop_file_path = desktop_path / "jenis-protocol.desktop"
        
        with open(desktop_file_path, "w") as f:
            f.write(desktop_file)
        
        os.chmod(desktop_file_path, 0o755)
        
        # Update database desktop
        try:
            subprocess.run(["update-desktop-database", str(desktop_path)], check=False)
        except:
            pass
        
        # Daftarkan dengan xdg-mime
        try:
            subprocess.run([
                "xdg-mime", "default", "jenis-protocol.desktop", "x-scheme-handler/jenis"
            ], check=False)
            print("✅ Protokol jenis:// berhasil didaftarkan di Linux!")
        except Exception as e:
            print(f"⚠️  Mungkin perlu konfigurasi manual: {e}")
        
        return True
    
    def create_browser_config(self):
        """Buat file konfigurasi untuk setiap browser"""
        config_dir = Path("browser_configs")
        config_dir.mkdir(exist_ok=True)
        
        print(f"📁 Membuat konfigurasi browser di folder: {config_dir}")
        
        # Config untuk Chrome/Chromium/Edge/Brave (Chromium-based)
        chrome_policy = {
            "AutoLaunchProtocolsFromOrigins": [
                {
                    "allowed_origins": ["*"],
                    "protocol": "jenis"
                }
            ]
        }
        
        with open(config_dir / "chrome_policy.json", "w") as f:
            json.dump(chrome_policy, f, indent=2)
        
        # Config untuk Firefox
        firefox_prefs = f"""// Preferensi Firefox untuk protokol jenis://
user_pref("network.protocol-handler.expose.jenis", true);
user_pref("network.protocol-handler.app.jenis", "{sys.executable}");
user_pref("network.protocol-handler.default.jenis", false);
"""
        
        with open(config_dir / "firefox_prefs.js", "w") as f:
            f.write(firefox_prefs)
        
        # Script helper untuk membuka di browser
        helper_script = f"""#!/usr/bin/env python3
\"\"\"
Helper script untuk membuka URL jenis:// di browser tertentu
\"\"\"

import sys
import webbrowser
import os

def open_in_browser(browser_name, url):
    \"\"\"Buka URL di browser spesifik\"\"\"
    
    browsers = {{
        'chrome': 'chrome',
        'firefox': 'firefox',
        'edge': 'edge',
        'safari': 'safari',
        'opera': 'opera',
        'brave': 'brave'
    }}
    
    if browser_name.lower() in browsers:
        try:
            # Coba buka dengan browser spesifik
            browser = webbrowser.get(browsers[browser_name.lower()])
            browser.open(url)
            print(f"✅ Dibuka di {{browser_name}}")
            return True
        except:
            pass
    
    # Fallback ke browser default
    webbrowser.open(url)
    print(f"✅ Dibuka di browser default")
    return True

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python browser_helper.py [browser_name] [url]")
        print("Browsers: chrome, firefox, edge, safari, opera, brave")
        sys.exit(1)
    
    if len(sys.argv) == 2:
        url = sys.argv[1]
        browser_name = "default"
    else:
        browser_name = sys.argv[1]
        url = sys.argv[2]
    
    open_in_browser(browser_name, url)
"""
        
        with open(config_dir / "browser_helper.py", "w") as f:
            f.write(helper_script)
        
        os.chmod(config_dir / "browser_helper.py", 0o755)
        
        print("✅ File konfigurasi browser dibuat!")
        return True
    
    def handle_url(self, url):
        """Handle URL jenis:// yang dibuka dari browser"""
        print(f"🔗 Menerima URL: {url}")
        
        # Parse URL
        if url.startswith("jenis://"):
            path = url[8:]  # Hapus "jenis://"
            
            # Jika ada parameter tambahan setelah path
            if "?" in path:
                path = path.split("?")[0]
            
            # Pastikan path aman
            path = os.path.basename(path)
            
            # Redirect ke server lokal
            target_url = f"{self.server_url}/{path}"
            print(f"🔄 Mengarahkan ke: {target_url}")
            
            # Buka di browser default
            webbrowser.open(target_url)
            return True
        
        return False
    
    def register(self):
        """Fungsi utama untuk mendaftarkan protokol"""
        print(f"🌐 Jenis Protocol Browser Integrator")
        print(f"   Sistem: {self.system}")
        print(f"   Browser terdeteksi: {list(self.browsers.keys())}")
        print()
        
        if self.system == "Windows":
            self.register_protocol_windows()
        elif self.system == "Darwin":
            self.register_protocol_macos()
        elif self.system == "Linux":
            self.register_protocol_linux()
        
        self.create_browser_config()
        
        print()
        print("=" * 60)
        print("🎉 INTEGRASI SELESAI!")
        print("=" * 60)
        print()
        print("Cara menggunakan:")
        print("1. Jalankan server: python server_jenis.py")
        print("2. Klik link jenis:// di browser atau jalankan:")
        print(f"   - Windows: start jenis:///index.php")
        print(f"   - macOS: open jenis:///index.php")
        print(f"   - Linux: xdg-open jenis:///index.php")
        print()
        print("Browser yang didukung:")
        for browser in self.browsers.keys():
            print(f"   ✅ {browser.capitalize()}")
    
    def test(self):
        """Test protokol jenis://"""
        test_url = "jenis:///test.php"
        print(f"🧪 Testing URL: {test_url}")
        
        if self.system == "Windows":
            os.system(f'start {test_url}')
        elif self.system == "Darwin":
            os.system(f'open {test_url}')
        elif self.system == "Linux":
            os.system(f'xdg-open {test_url}')
        
        print("✅ Test dikirim ke sistem!")


if __name__ == "__main__":
    integrator = JenisBrowserIntegrator()
    
    if len(sys.argv) > 1:
        if sys.argv[1] == "--register":
            integrator.register()
        elif sys.argv[1] == "--test":
            integrator.test()
        elif sys.argv[1] == "--handle":
            if len(sys.argv) > 2:
                integrator.handle_url(sys.argv[2])
        elif sys.argv[1] == "--list":
            print("Browser terdeteksi:")
            for name, path in integrator.browsers.items():
                print(f"  {name}: {path}")
        else:
            print("Usage:")
            print("  python browser_integrator.py --register   # Daftarkan protokol")
            print("  python browser_integrator.py --test       # Test protokol")
            print("  python browser_integrator.py --list       # List browser")
            print("  python browser_integrator.py --handle [url] # Handle URL")
    else:
        integrator.register()

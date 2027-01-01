# 🌐 JENIS PROTOCOL v2.0 - UNIVERSAL DEVICE SUPPORT

## ✅ Protokol `jenis://` Sekarang Bisa Digunakan di SEMUA Perangkat!

### 📱 Daftar Perangkat yang Didukung:

#### 🖥️ **Desktop**
- ✅ Windows (10, 11, Server)
- ✅ macOS (Monterey, Ventura, Sonoma)
- ✅ Linux (Ubuntu, Debian, Fedora, Arch, dll)

#### 📲 **Mobile**
- ✅ Android (semua versi)
- ✅ iOS (iPhone, iPad)

#### 📺 **Smart Devices**
- ✅ Smart TV (WebOS, Tizen, Android TV)
- ✅ IoT Devices (Raspberry Pi, OpenWRT)

#### 🌍 **Browser Support**
- ✅ Google Chrome
- ✅ Mozilla Firefox
- ✅ Safari
- ✅ Microsoft Edge
- ✅ Opera
- ✅ Brave
- ✅ Samsung Internet
- ✅ Browser bawaan Smart TV

---

## 🚀 Cara Menggunakan

### 1️⃣ **Di Desktop (Windows/macOS/Linux)**

```bash
# Jalankan server
python3 jenis_universal.py

# Atau daftarkan protokol terlebih dahulu
python3 jenis_universal.py --register

# Lihat info perangkat
python3 jenis_universal.py --info
```

**Akses via:**
- HTTP: `http://localhost:8080/index.php`
- Protocol: `jenis:///index.php`

### 2️⃣ **Di Android**

**Opsi A: Termux**
```bash
pkg install python php
cd /sdcard/Download/jenis-project
python jenis_universal.py
```

**Opsi B: Aplikasi Native**
Tambahkan ke `AndroidManifest.xml`:
```xml
<activity android:name=".JenisHandler">
    <intent-filter>
        <action android:name="android.intent.action.VIEW" />
        <category android:name="android.intent.category.DEFAULT" />
        <category android:name="android.intent.category.BROWSABLE" />
        <data android:scheme="jenis" />
    </intent-filter>
</activity>
```

### 3️⃣ **Di iOS**

**Opsi A: Shortcuts App**
1. Buka app Shortcuts
2. Buat shortcut baru
3. Add action: "URL" → `jenis:///index.php`
4. Add action: "Open URLs"

**Opsi B: App Development**
Tambahkan ke `Info.plist`:
```xml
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
```

### 4️⃣ **Di Smart TV**

**WebOS (LG):**
```javascript
// Di aplikasi web WebOS
window.location.href = 'jenis:///index.php';
```

**Tizen (Samsung):**
```javascript
// Gunakan tizen-web-app
location.href = 'jenis:///index.php';
```

### 5️⃣ **Di IoT Devices**

**Raspberry Pi:**
```bash
# Install
sudo apt install python3 php-cli

# Run as service
sudo nano /etc/systemd/system/jenis-server.service
```

**OpenWRT:**
```bash
opkg install python3 php7-cli
python3 jenis_universal.py --port 80
```

---

## 🔧 Fitur Unggulan

| Fitur | Deskripsi |
|-------|-----------|
| 🎯 **Auto-Detection** | Otomatis deteksi tipe perangkat & OS |
| 🔒 **Security** | Proteksi directory traversal & XSS |
| ⚡ **Fast** | Lightweight, tidak perlu XAMPP/WAMP |
| 🌍 **Cross-Platform** | Satu kode untuk semua perangkat |
| 📊 **JSON API** | Response JSON untuk mobile apps |
| 🎨 **Responsive UI** | Tampilan otomatis menyesuaikan device |
| 🔌 **PHP Support** | Eksekusi PHP files langsung |
| 📱 **Mobile Ready** | Intent filters & URL schemes |

---

## 📋 Command Reference

```bash
# Start server
python3 jenis_universal.py

# Start dengan port custom
python3 jenis_universal.py --port 9000

# Register protokol ke OS
python3 jenis_universal.py --register

# Lihat info perangkat
python3 jenis_universal.py --info

# Bantuan
python3 jenis_universal.py --help
```

---

## 🧪 Testing

### Test di Browser Desktop:
```
http://localhost:8080/index.php
jenis:///index.php
```

### Test di Mobile (setelah deploy):
```
jenis:///fetch_data.php
```

### Test JSON API:
```bash
curl -H "Accept: application/json" http://localhost:8080/test
```

### Test dari Command Line:
```bash
# Linux/macOS
xdg-open 'jenis:///index.php'  # Linux
open 'jenis:///index.php'      # macOS

# Windows
start jenis:///index.php
```

---

## 🏗️ Arsitektur

```
┌─────────────────────────────────────────┐
│         JENIS PROTOCOL SERVER           │
├─────────────────────────────────────────┤
│  📱 Device Detection Layer              │
│     • Windows/macOS/Linux               │
│     • Android/iOS                       │
│     • SmartTV/IoT                       │
├─────────────────────────────────────────┤
│  🌐 Protocol Handler                    │
│     • HTTP/HTTPS                        │
│     • jenis://                          │
│     • Fallback modes                    │
├─────────────────────────────────────────┤
│  ⚙️ PHP Executor                        │
│     • .php files                        │
│     • Database connections              │
│     • Form processing                   │
├─────────────────────────────────────────┤
│  📄 Static File Server                  │
│     • HTML/CSS/JS                       │
│     • Images/Media                      │
└─────────────────────────────────────────┘
```

---

## 💡 Use Cases

1. **Web App Universal** - Satu aplikasi untuk semua device
2. **IoT Dashboard** - Kontrol device IoT via browser
3. **Smart Home** - Interface home automation
4. **Digital Signage** - Tampilan informasi publik
5. **Kiosk Mode** - Aplikasi standalone di public display
6. **Cross-Platform Tool** - Developer tool multi-device

---

## ⚠️ Catatan Penting

1. **PHP harus terinstall** untuk menjalankan file `.php`
2. **Port 8080** harus tersedia (atau gunakan flag `--port`)
3. **Firewall** mungkin perlu dikonfigurasi untuk akses jaringan
4. **HTTPS** memerlukan konfigurasi tambahan (SSL certificate)

---

## 📞 Support

Jika mengalami masalah:
1. Cek output console untuk error messages
2. Pastikan PHP terinstall: `php --version`
3. Test dengan `--info` flag untuk diagnosa device
4. Periksa firewall/port conflicts

---

**🎉 Selamat! Protokol `jenis://` sekarang bisa digunakan di SEMUA perangkat!**

Versi: 2.0.0  
License: MIT  
Author: JenisProtocol Team

# 🌐 Jenis Protocol - Integrasi Browser Universal

## 📋 Gambaran Umum

Sistem ini mengintegrasikan protokol kustom `jenis://` ke **SEMUA browser utama**:
- ✅ Google Chrome / Chromium
- ✅ Mozilla Firefox
- ✅ Microsoft Edge
- ✅ Safari (macOS)
- ✅ Opera
- ✅ Brave

## 🚀 Cara Menggunakan

### 1. Daftarkan Protokol ke Sistem

```bash
# Windows, macOS, atau Linux
python3 browser_integrator.py --register
```

### 2. Jalankan Server Jenis

```bash
python3 server_jenis.py
```

### 3. Akses via Protokol `jenis://`

Setelah registrasi, Anda bisa:

**Dari Command Line:**
```bash
# Windows
start jenis:///index.php

# macOS
open jenis:///index.php

# Linux
xdg-open jenis:///index.php
```

**Dari HTML/JavaScript:**
```html
<a href="jenis:///index.php">Buka di Jenis Protocol</a>
<button onclick="window.location='jenis:///process.php'">Submit Form</button>
```

**Dari Browser:**
Klik link dengan `jenis://` dan browser akan otomatis membuka handler!

## 🔧 File Konfigurasi Browser

Setelah menjalankan `--register`, folder `browser_configs/` akan dibuat berisi:

| File | Fungsi |
|------|--------|
| `chrome_policy.json` | Policy untuk Chrome/Edge/Brave/Opera |
| `firefox_prefs.js` | Preferensi untuk Firefox |
| `browser_helper.py` | Helper script untuk buka di browser spesifik |

### Contoh Penggunaan Helper:

```bash
# Buka di Chrome
python browser_configs/browser_helper.py chrome jenis:///index.php

# Buka di Firefox
python browser_configs/browser_helper.py firefox jenis:///index.php

# Buka di browser default
python browser_configs/browser_helper.py jenis:///index.php
```

## 🛠️ Perintah Tersedia

```bash
# Daftarkan protokol
python3 browser_integrator.py --register

# Test protokol
python3 browser_integrator.py --test

# List browser terdeteksi
python3 browser_integrator.py --list

# Handle URL (dipanggil otomatis oleh OS)
python3 browser_integrator.py --handle "jenis:///index.php"
```

## 🔍 Deteksi Browser Otomatis

Script akan otomatis mendeteksi browser yang terinstall:

**Windows:**
- `C:\Program Files\Google\Chrome\Application\chrome.exe`
- `C:\Program Files\Mozilla Firefox\firefox.exe`
- `C:\Program Files\Microsoft\Edge\Application\msedge.exe`
- Dan lainnya...

**macOS:**
- `/Applications/Google Chrome.app/...`
- `/Applications/Firefox.app/...`
- `/Applications/Safari.app/...`
- Dan lainnya...

**Linux:**
- `google-chrome`, `chromium`
- `firefox`, `firefox-esr`
- `microsoft-edge-stable`
- Dan lainnya...

## ⚙️ Cara Kerja

### Windows Registry
```
HKEY_CURRENT_USER\Software\Classes\jenis\
    (Default) = "URL:Jenis Protocol"
    "URL Protocol" = ""
    shell\open\command\
        (Default) = "python.exe browser_integrator.py --handle "%1""
```

### macOS .app Bundle
Membuat `JenisProtocolHandler.app` dengan `Info.plist` yang mendaftarkan URL scheme.

### Linux Desktop Entry
Membuat file `.desktop` di `~/.local/share/applications/` dengan MIME type `x-scheme-handler/jenis`.

## 🔒 Keamanan

- ✅ Validasi path untuk mencegah directory traversal
- ✅ Hanya menerima URL dengan skema `jenis://`
- ✅ Redirect aman ke server lokal (`http://localhost:8080`)

## 🎯 Use Cases

1. **Deep Linking** - Buat link khusus untuk aplikasi web Anda
2. **Custom Protocol** - Seperti `mailto:` tapi untuk aplikasi Anda
3. **Browser Integration** - Integrasi mulus dengan semua browser
4. **Development** - Testing aplikasi web dengan protokol kustom

## 📝 Contoh Implementasi Lengkap

```html
<!DOCTYPE html>
<html>
<head>
    <title>Jenis Protocol Demo</title>
</head>
<body>
    <h1>Demo Protokol jenis://</h1>
    
    <!-- Link langsung -->
    <a href="jenis:///index.php">📄 Buka index.php</a>
    
    <!-- Dengan parameter -->
    <a href="jenis:///process.php?action=submit">⚡ Submit Action</a>
    
    <!-- Button dengan JavaScript -->
    <button onclick="window.location='jenis:///fetch_data.php'">
        🔄 Refresh Data
    </button>
    
    <!-- Form action custom -->
    <form action="javascript:window.location='jenis:///process.php'">
        <input type="text" name="data" placeholder="Enter data">
        <button type="submit">Send via jenis://</button>
    </form>
</body>
</html>
```

## 🐛 Troubleshooting

### Browser meminta konfirmasi
Beberapa browser akan meminta konfirmasi pertama kali. Klik "Allow" atau "Open".

### Protokol tidak terdaftar
Jalankan ulang dengan hak akses administrator/root:
```bash
# Windows (Run as Administrator)
python browser_integrator.py --register

# Linux/macOS
sudo python3 browser_integrator.py --register
```

### Firefox tidak merespon
Import konfigurasi manual:
1. Buka `about:config` di Firefox
2. Copy isi `browser_configs/firefox_prefs.js`
3. Restart Firefox

## 📊 Kompatibilitas

| OS | Chrome | Firefox | Edge | Safari | Opera | Brave |
|----|--------|---------|------|--------|-------|-------|
| Windows | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ |
| macOS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Linux | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ |

---

**Dibuat dengan ❤️ untuk Jenis Protocol**

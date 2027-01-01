# CustomOS - Sistem Operasi Kustom Berbasis Debian

## 🖥️ Overview

**CustomOS** adalah sistem operasi kustom berbasis web yang mensimulasikan pengalaman desktop Linux lengkap dengan UI/UX modern.

### Spesifikasi Sistem
- **Distribusi**: Debian GNU/Linux 12 (bookworm)
- **Kernel**: 4.19.91-c8dfc93.al7.x86_64
- **Arsitektur**: x86_64
- **User Default**: customuser
- **Password**: custompass

## 📁 Struktur File

```
/workspace/
├── customos_index.html      # Halaman utama (HTML)
├── customos_style.css       # Styling UI/UX
├── customos_core.js         # Core system functions
├── customos_apps.js         # Aplikasi desktop
├── customos_terminal.js     # Terminal emulator
├── customos_filemanager.js  # File manager & additional styles
└── customos_settings.js     # Settings module
```

## 🚀 Fitur Utama

### 1. Boot Sequence & Login
- Animasi boot screen dengan loading bar
- Login screen dengan autentikasi password
- User session management

### 2. Desktop Environment
- **Desktop Icons**: Home, Terminal, Browser, Settings, Text Editor, Calculator
- **Taskbar**: Start menu, running apps, system tray, clock
- **Pengelolaan Jendela**: Drag, resize, minimize, maximize, close
- **Start Menu**: Search bar, aplikasi list, power options

### 3. Aplikasi Built-in

#### 📂 File Manager
- Navigasi direktori virtual
- Browse folder dan file
- Dual-click untuk membuka file/folder
- Toolbar dengan navigation buttons
- Status bar menampilkan jumlah item

#### 💻 Terminal
- Emulator terminal Linux lengkap
- Command history (↑/↓ arrows)
- Commands tersedia:
  - `help` - Tampilkan bantuan
  - `clear` - Bersihkan layar
  - `whoami` - Tampilkan user saat ini
  - `pwd` - Print working directory
  - `ls [path]` - List directory contents
  - `cd [path]` - Change directory
  - `cat [file]` - Display file contents
  - `echo [text]` - Display text
  - `date` - Tanggal/waktu saat ini
  - `uname [-a]` - System information
  - `neofetch` - System info dengan logo ASCII
  - `history` - Command history
  - `reboot` - Restart sistem
  - `shutdown` - Shutdown sistem

#### 🌐 Web Browser
- URL bar dengan navigation
- Support iframe untuk website eksternal
- Back/Forward/Refresh buttons
- Placeholder untuk search functionality

#### 📝 Text Editor
- New/Open/Save functions
- Real-time word count
- Cursor position indicator (line, column)
- Syntax highlighting ready
- Save ke virtual file system

#### 🧮 Calculator
- Basic operations (+, -, ×, ÷)
- Advanced features (±, %)
- Responsive button layout
- Large display

#### ⚙️ Settings
- System settings panel
- Display configuration
- Network settings
- User management
- About system information

#### 📊 System Monitor
- Real-time CPU usage
- Memory usage tracking
- Process list table
- Auto-refresh setiap 2 detik

#### ℹ️ About System
- System information display
- Kernel details
- Build date
- CustomOS branding

### 4. System Features

#### Power Management
- **Shutdown**: Animasi shutdown dengan fade out
- **Restart**: Reload halaman
- **Logout**: Kembali ke login screen
- **Lock**: Lock session tanpa logout

#### Notification System
- Success notifications (hijau)
- Error notifications (merah)
- Info notifications (biru)
- Auto-dismiss setelah 3 detik

#### Virtual File System
- Struktur folder hierarkis
- Operasi baca/tulis berkas
- Navigasi direktori
- Dilengkapi berkas welcome.txt

#### Pengelolaan Jendela
- Jendela yang dapat digeser
- Resizable windows
- Minimize/Maximize/Close controls
- Z-index management (bring to front)
- Taskbar integration
- Active window highlighting

## 🎨 UI/UX Design

### Color Scheme
```css
--primary-color: #2c5aa0
--secondary-color: #1a365d
--accent-color: #4299e1
--bg-dark: #1a202c
--bg-light: #2d3748
--text-light: #f7fafc
--text-dim: #a0aec0
--success: #48bb78
--warning: #ecc94b
--danger: #f56565
```

### Design Features
- Glassmorphism effects (backdrop-filter blur)
- Smooth animations dan transitions
- Hover effects pada semua interactive elements
- Custom scrollbars
- Responsive design untuk berbagai screen sizes
- Font Awesome icons untuk visual consistency

### Animations
- Boot screen loading animation
- Fade in/out transitions
- Slide up/down for menus
- Scale effects on hover
- Progress bar animations

## 🔧 Cara Menggunakan

### Metode 1: Direct HTML
```bash
cd /workspace
python3 -m http.server 8080
# Buka browser: http://localhost:8080/customos_index.html
```

### Metode 2: PHP Server
```bash
cd /workspace
php -S localhost:8080
# Buka browser: http://localhost:8080/customos_index.html
```

### Metode 3: File Browser
Buka langsung `customos_index.html` di browser modern

## 🎯 User Experience Flow

1. **Boot** → Loading screen (3.5 detik)
2. **Login** → Masukkan password: `custompass`
3. **Desktop** → Akses aplikasi dari desktop icons atau start menu
4. **Multitasking** → Buka multiple windows, switch antar apps
5. **Power** → Shutdown/restart/logout dari start menu

## 📱 Keyboard Shortcuts

| Shortcut | Function |
|----------|----------|
| ↑/↓ (Terminal) | Command history |
| Enter (Terminal) | Execute command |
| Double-click (Desktop) | Open app |
| Click (Taskbar) | Switch/minimize app |

## 🔐 Security Notes

- Password default: `custompass`
- Session tidak persistent (reset on refresh)
- File system adalah virtual (in-memory)
- Tidak ada akses ke host filesystem

## 🛠️ Development

### Menambah Aplikasi Baru

1. Buat app object di `customos_apps.js`:
```javascript
myapp: {
    title: 'My App',
    icon: 'fa-icon-name',
    width: '600px',
    height: '400px',
    init: (windowId) => MyAppComponent.init(windowId)
}
```

2. Buat component dengan method `init(windowId)`
3. Tambahkan styling di CSS files
4. Add desktop icon di HTML jika diperlukan

### Modifikasi File System

Edit struktur di `customos_core.js`:
```javascript
this.fileSystem = {
    '/home/customuser': {
        type: 'folder',
        children: {
            // Tambah folder/file baru di sini
        }
    }
};
```

## 📊 Performance

- Lightweight: ~80KB total JavaScript
- No external dependencies (selain Font Awesome CDN)
- Fast boot time (<4 seconds)
- Smooth 60fps animations
- Responsive window management

## 🌟 Keunggulan

✅ UI/UX modern dan intuitif  
✅ Complete desktop environment simulation  
✅ Multiple aplikasi built-in  
✅ Terminal emulator dengan command support  
✅ Virtual file system  
✅ Window management lengkap  
✅ Responsive design  
✅ Easy to extend  
✅ No backend required  
✅ Cross-browser compatible  

## 📄 License

CustomOS dibuat untuk tujuan edukasi dan demonstrasi.

---

**Dibangun dengan ❤️ menggunakan HTML, CSS, dan JavaScript**

*CustomOS - Debian GNU/Linux 12 (bookworm) - Kernel 4.19.91-c8dfc93.al7.x86_64*

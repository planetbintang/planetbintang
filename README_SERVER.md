# 🚀 JENIS CUSTOM WEB SERVER & PROTOKOL

Server web kustom buatan sendiri (bukan Apache/Nginx) yang dirancang khusus untuk menjalankan file PHP dan mendukung protokol kustom `jenis://`.

## 📁 Struktur File

```
/workspace/
├── server_jenis.py      # Server utama (Python HTTP Server + PHP Executor)
├── launcher.py          # Handler untuk protokol jenis://
├── index.php            # Contoh aplikasi PHP
├── style.css            # CSS
├── script.js            # JavaScript
├── config.php           # Konfigurasi database
├── process.php          # Proses form
├── fetch_data.php       # Fetch data dari DB
└── README.md            # Dokumentasi ini
```

## 🔧 Cara Menjalankan Server

### 1. Pastikan PHP Terinstall
Cek instalasi PHP:
```bash
php -v
```
Jika belum terinstall, install terlebih dahulu.

### 2. Jalankan Server Jenis
```bash
cd /workspace
python3 server_jenis.py
```

Server akan berjalan di **http://localhost:8080**

### 3. Akses Aplikasi
Buka browser dan akses:
- http://localhost:8080
- http://localhost:8080/index.php

---

## 🌐 Protokol Kustom: `jenis://`

Protokol `jenis://` adalah protokol kustom yang berfungsi seperti `http://` tetapi dikhususkan untuk server ini.

### Cara Mengaktifkan Protokol `jenis://`

#### Di Windows:
```cmd
python server_jenis.py --register
```
Ini akan menambahkan entri ke Windows Registry sehingga browser mengenali `jenis://`.

#### Di Linux:
```bash
python3 server_jenis.py --register
```
Ini akan membuat file `.desktop` di `~/.local/share/applications/`.

> ⚠️ **Catatan:** Setelah registrasi, Anda mungkin perlu me-restart browser atau logout/login agar protokol dikenali.

### Cara Menggunakan `jenis://`

Setelah server berjalan dan protokol terdaftar, Anda bisa mengakses:

```
jenis:///index.php
jenis:///style.css
jenis:///process.php?name=Test
```

Browser akan otomatis membuka link tersebut melalui `launcher.py` yang akan meneruskannya ke `http://localhost:8080/...`.

---

## ⚙️ Fitur Server

1. **PHP Executor**: Secara otomatis mendeteksi file `.php` dan menjalankannya menggunakan PHP CLI.
2. **Static File Server**: Melayani file statis (HTML, CSS, JS, Gambar) secara langsung.
3. **Security**: Mencegah directory traversal attack.
4. **Custom Logging**: Log request dengan format berwarna.
5. **Protocol Handler**: Mendukung protokol kustom `jenis://`.

---

## 🛠️ Troubleshooting

### Error: "PHP Binary not found"
Pastikan PHP sudah terinstall dan ada di PATH sistem.
- Windows: Tambahkan `C:\php` ke Environment Variables PATH.
- Linux/Mac: `sudo apt install php-cli` atau `brew install php`.

### Protokol `jenis://` tidak berfungsi di browser
1. Pastikan sudah menjalankan `--register`.
2. Restart browser sepenuhnya (tutup semua tab).
3. Di Chrome/Edge, coba ketik `jenis://test` di address bar, jika muncul pesan error "protocol not registered", berarti registrasi gagal.

### Port 8080 sudah digunakan
Edit file `server_jenis.py`, ubah variabel `PORT = 8080` menjadi port lain (misal 8000).

---

## 📝 Perbedaan dengan Apache/Nginx

| Fitur | Apache/Nginx | Jenis Server |
|-------|--------------|--------------|
| Bahasa | C/C++ | Python |
| Kompleksitas | Tinggi | Rendah |
| Konfigurasi | File conf kompleks | Single file script |
| PHP Handling | Module (mod_php/php-fpm) | CLI Subprocess |
| Performa | Sangat Tinggi | Cukup untuk development |
| Penggunaan | Production | Development/Testing |

---

## 🎯 Contoh Penggunaan

1. **Development Lokal Cepat**: Tidak perlu setup XAMPP/WAMP yang berat.
2. **Testing Protokol Kustom**: Simulasi bagaimana aplikasi bekerja dengan custom URL scheme.
3. **Embedded System**: Server ringan untuk device dengan resource terbatas.

---

Dibuat dengan ❤️ untuk komunitas developer Indonesia.

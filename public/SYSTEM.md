# Directory Management System

## Overview
Sistem manajemen direktori yang mengelola folder '.' (current directory) dan '/' (root/public).

## Struktur Folder
```
/public/
├── dir_manager.php      - Mengelola sistem '.'
├── file_manager.php     - Mengelola sistem '/'
├── path_resolver.php    - Resolver path
├── scanner.php          - Scanner direktori
├── config.php           - Konfigurasi sistem
├── logger.php           - Logging sistem
├── security.php         - Keamanan
├── controller.php       - Controller utama
├── style.css            - Styling
├── app.js               - JavaScript
└── ...                  - File lainnya

## Fitur
- Manajemen file dan direktori
- Security validation
- Path resolution
- Logging system
- Responsive UI

## Cara Penggunaan
1. Akses melalui web server
2. Semua file berada di folder /public/
3. Sistem otomatis mendeteksi struktur direktori

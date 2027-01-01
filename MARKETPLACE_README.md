# OS Marketplace Configuration

## Deskripsi
File konfigurasi marketplace untuk semua jenis sistem operasi dari archive/library resmi. Bagian integral dari konfigurasi webserver.

## Fitur

### 1. Kategori OS yang Tersedia
- **Linux Distributions**: Ubuntu, Debian, CentOS, Fedora, Arch Linux, openSUSE, Kali Linux, Linux Mint, Alpine, Rocky Linux, AlmaLinux
- **Windows**: Windows 11, Windows 10, Windows Server
- **macOS**: Sonoma, Ventura, Monterey
- **BSD Systems**: FreeBSD, OpenBSD, NetBSD, DragonFly BSD
- **Unix Systems**: Oracle Solaris, illumos (OmniOS, OpenIndiana)
- **Mobile OS**: Android (AOSP, LineageOS, /e/OS), iOS/iPadOS, GrapheneOS, CalyxOS
- **Embedded & IoT**: Raspberry Pi OS, Ubuntu Core, OpenWrt, DD-WRT, pfSense, OPNsense
- **Container & Virtualization**: Docker Images, LXC/LXD, Proxmox VE, VMware ESXi, VirtualBox, QEMU
- **Specialized OS**: Tails, Whonix, GParted Live, Clonezilla, SystemRescue, NixOS, Gentoo

### 2. Fungsi Utama

#### PHP Class: OSMarketplace
```php
// Mendapatkan semua kategori
OSMarketplace::getCategories();

// Mendapatkan detail kategori
OSMarketplace::getCategoryDetails($category);

// Mendapatkan distribusi dalam kategori
OSMarketplace::getDistributions($category);

// Pencarian OS
OSMarketplace::searchOS($query);

// Mendapatkan link download
OSMarketplace::getDownloadLinks($category, $distribution);

// Render HTML marketplace
OSMarketplace::renderMarketplace();

// Export JSON API
OSMarketplace::toJSON();

// Export konfigurasi webserver
OSMarketplace::exportWebserverConfig('nginx'); // atau 'apache'
```

#### Helper Functions
```php
displayMarketplace();    // Menampilkan HTML marketplace
getMarketplaceJSON();    // Output JSON API
```

### 3. Integrasi dengan index.php
File ini sudah terintegrasi dengan `index.php`:
- Include otomatis di bagian main content
- Search box untuk mencari OS
- Navigation bar untuk navigasi antar kategori
- Smooth scroll untuk pengalaman pengguna yang lebih baik

### 4. Styling CSS
File `style.css` telah diperbarui dengan:
- `.marketplace-container`: Container utama marketplace
- `.marketplace-grid`: Grid layout untuk item OS
- `.marketplace-item`: Card untuk setiap distribusi OS
- `.download-btn`: Tombol download dengan efek hover
- `.marketplace-search`: Input pencarian
- `.marketplace-nav`: Navigasi kategori
- Responsive design untuk mobile devices

## Cara Penggunaan

### 1. Akses Halaman Web
Buka browser dan akses `index.php`. Marketplace akan muncul di bagian tengah halaman.

### 2. Mencari OS
Gunakan search box di bagian atas marketplace untuk mencari sistem operasi berdasarkan nama.

### 3. Navigasi Kategori
Klik pada tombol kategori di navigation bar untuk langsung menuju kategori yang diinginkan.

### 4. Download OS
Klik tombol download pada link yang tersedia untuk mengunduh ISO/image OS yang diinginkan.

## API Endpoint

Untuk mendapatkan data dalam format JSON:
```php
// Buat file api/marketplace.php
<?php
require_once '../os_marketplace_config.php';
getMarketplaceJSON();
?>
```

Kemudian akses melalui: `http://your-server/api/marketplace.php`

## Konfigurasi Webserver

### Nginx
```nginx
location /marketplace {
    alias /path/to/marketplace;
    index index.php;
}

location /downloads/ {
    proxy_pass https://mirror.example.com/;
    proxy_cache_valid 200 1d;
    proxy_buffering on;
}
```

### Apache
```apache
<Directory "/path/to/marketplace">
    Options Indexes FollowSymLinks
    AllowOverride All
    Require all granted
</Directory>

RewriteEngine On
RewriteRule ^marketplace$ marketplace/index.php [L]
```

## Struktur Data

Setiap OS memiliki struktur data sebagai berikut:
```php
'ubuntu' => [
    'name' => 'Ubuntu',
    'versions' => [
        '24.04 LTS' => [
            'main' => 'https://releases.ubuntu.com/...',
            'alternate' => 'https://cdimage.ubuntu.com/...',
            'cloud' => 'https://cloud-images.ubuntu.com/...'
        ]
    ],
    'architecture' => ['amd64', 'i386', 'arm64', 'armhf']
]
```

## Konstanta

```php
define('MARKETPLACE_ENABLED', true);   // Enable/disable marketplace
define('MARKETPLACE_VERSION', '1.0.0'); // Version marketplace
```

## Update dan Pemeliharaan

Untuk menambahkan OS baru:
1. Buka file `os_marketplace_config.php`
2. Tambahkan entri baru di array `$osCategories`
3. Pastikan format sesuai dengan struktur yang ada
4. Update CSS jika diperlukan untuk tampilan baru

## Catatan Penting

- Semua link download mengarah ke sumber resmi (official mirrors)
- Beberapa link menggunakan pattern wildcard (*) untuk versi terbaru
- Untuk production, pertimbangkan untuk caching link download
- Implementasi rate limiting disarankan untuk mencegah abuse

## Lisensi

Bagian dari konfigurasi webserver JenisProtokol.

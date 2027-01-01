#!/bin/bash
# ============================================
# Custom OS Builder - Debian GNU/Linux 12
# ============================================
# Distribusi: Debian GNU/Linux 12 (bookworm)
# Kernel: 4.19.91-c8dfc93.al7.x86_64
# Arsitektur: x86_64
# ============================================

set -e

# Konfigurasi Sistem
OS_NAME="CustomOS"
OS_VERSION="1.0"
DEBIAN_VERSION="12"
DEBIAN_CODENAME="bookworm"
KERNEL_VERSION="4.19.91-c8dfc93.al7.x86_64"
ARCHITECTURE="x86_64"

# Warna Output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fungsi Logging
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Banner
show_banner() {
    echo -e "${GREEN}"
    echo "============================================"
    echo "  Custom OS Builder - Debian GNU/Linux 12"
    echo "============================================"
    echo -e "${NC}"
    echo "Distribusi : Debian GNU/Linux 12 (bookworm)"
    echo "Kernel     : $KERNEL_VERSION"
    echo "Arsitektur : $ARCHITECTURE"
    echo "Versi OS   : $OS_NAME v$OS_VERSION"
    echo ""
}

# Cek apakah dijalankan sebagai root
check_root() {
    if [ "$EUID" -ne 0 ]; then
        log_error "Script harus dijalankan sebagai root!"
        exit 1
    fi
    log_success "Root privileges verified"
}

# Update sistem dasar
update_system() {
    log_info "Updating package lists..."
    apt-get update -qq
    log_success "Package lists updated"
}

# Install paket dasar
install_base_packages() {
    log_info "Installing base packages..."
    apt-get install -y \
        build-essential \
        curl \
        wget \
        git \
        vim \
        nano \
        htop \
        net-tools \
        iputils-ping \
        dnsutils \
        ssh \
        sudo \
        software-properties-common \
        apt-transport-https \
        ca-certificates \
        gnupg \
        lsb-release
    log_success "Base packages installed"
}

# Konfigurasi kernel kustom
setup_custom_kernel() {
    log_info "Setting up custom kernel $KERNEL_VERSION..."
    
    # Buat direktori untuk kernel modules
    mkdir -p /lib/modules/$KERNEL_VERSION
    
    # Catat informasi kernel
    cat > /etc/kernel_version.conf << EOF
KERNEL_VERSION=$KERNEL_VERSION
ARCHITECTURE=$ARCHITECTURE
BUILD_DATE=$(date +%Y-%m-%d)
EOF
    
    log_success "Custom kernel configuration completed"
}

# Konfigurasi sistem
configure_system() {
    log_info "Configuring system..."
    
    # Set hostname
    echo "$OS_NAME" > /etc/hostname
    
    # Buat file identitas OS
    cat > /etc/os-release-custom << EOF
NAME="$OS_NAME"
VERSION="$OS_VERSION"
ID="customos"
ID_LIKE="debian"
VERSION_ID="$DEBIAN_VERSION"
PRETTY_NAME="$OS_NAME $OS_VERSION (Debian GNU/Linux $DEBIAN_VERSION)"
ANSI_COLOR="\033[1;34m"
HOME_URL="https://customos.local"
SUPPORT_URL="https://support.customos.local"
BUG_REPORT_URL="https://bugs.customos.local"
DEBIAN_CODENAME="$DEBIAN_CODENAME"
KERNEL_VERSION="$KERNEL_VERSION"
ARCHITECTURE="$ARCHITECTURE"
EOF
    
    # Backup os-release original dan gunakan custom
    cp /etc/os-release /etc/os-release.backup
    cp /etc/os-release-custom /etc/os-release
    
    log_success "System configured"
}

# Setup pengguna default
setup_default_user() {
    log_info "Setting up default user..."
    
    if ! id -u customuser >/dev/null 2>&1; then
        useradd -m -s /bin/bash -G sudo customuser
        echo "customuser:custompass" | chpasswd
        log_success "Default user 'customuser' created"
    else
        log_warning "User 'customuser' already exists"
    fi
}

# Optimasi sistem
optimize_system() {
    log_info "Optimizing system..."
    
    # Enable TRIM untuk SSD
    systemctl enable fstrim.timer
    
    # Konfigurasi swappiness
    echo "vm.swappiness=10" >> /etc/sysctl.conf
    
    # Enable IP forwarding
    echo "net.ipv4.ip_forward=1" >> /etc/sysctl.conf
    
    # Apply sysctl changes
    sysctl -p >/dev/null 2>&1
    
    log_success "System optimized"
}

# Cleanup
cleanup() {
    log_info "Cleaning up..."
    apt-get autoremove -y
    apt-get autoclean
    log_success "Cleanup completed"
}

# Tampilkan informasi sistem
show_system_info() {
    echo ""
    echo -e "${GREEN}============================================${NC}"
    echo -e "${GREEN}  System Information${NC}"
    echo -e "${GREEN}============================================${NC}"
    echo ""
    echo "OS Name       : $OS_NAME"
    echo "Version       : $OS_VERSION"
    echo "Distribution  : Debian GNU/Linux $DEBIAN_VERSION ($DEBIAN_CODENAME)"
    echo "Kernel        : $KERNEL_VERSION"
    echo "Architecture  : $ARCHITECTURE"
    echo "Build Date    : $(date +%Y-%m-%d)"
    echo ""
}

# Main function
main() {
    show_banner
    
    check_root
    update_system
    install_base_packages
    setup_custom_kernel
    configure_system
    setup_default_user
    optimize_system
    cleanup
    
    show_system_info
    
    log_success "Custom OS installation completed successfully!"
    echo ""
    echo "Reboot sistem untuk menerapkan perubahan."
}

# Jalankan main function
main "$@"

#!/bin/bash
# Jenis OS Kernel Bootstrap
# Version: 1.0.0

echo "========================================="
echo "       JENIS OS - Booting System        "
echo "========================================="
echo "[BOOT] Initializing kernel..."
sleep 1
echo "[BOOT] Loading system modules..."
sleep 1
echo "[BOOT] Mounting filesystems..."
sleep 1
echo "[BOOT] Starting system services..."
sleep 1
echo "[BOOT] Memuat lingkungan antarmuka pengguna..."
sleep 1
echo "========================================="
echo "       Selamat datang di Jenis OS!             "
echo "========================================="
echo ""
echo "Sistem siap. Ketik 'help' untuk melihat perintah."
echo ""

# Main shell loop
while true; do
    read -p "jenis@os:~$ " command
    
    case $command in
        "help")
            echo "Available commands:"
            echo "  ls       - List files"
            echo "  clear    - Clear screen"
            echo "  sysinfo  - Show system information"
            echo "  apps     - List installed applications"
            echo "  settings - Open system settings"
            echo "  exit     - Exit the system"
            ;;
        "ls")
            ls -la /workspace/jenis/home/user/
            ;;
        "clear")
            clear
            ;;
        "sysinfo")
            echo "Jenis OS v1.0.0"
            echo "Kernel: Jenis-Kernel-1.0"
            echo "Architecture: x86_64"
            echo "UI Framework: KustomUI"
            ;;
        "apps")
            echo "Installed Applications:"
            echo "  - File Manager"
            echo "  - Text Editor"
            echo "  - Terminal"
            echo "  - Settings"
            echo "  - Browser (simulated)"
            ;;
        "settings")
            echo "Opening System Settings..."
            cat /workspace/jenis/etc/settings.conf
            ;;
        "exit")
            echo "Shutting down Jenis OS..."
            break
            ;;
        "")
            ;;
        *)
            echo "Command not found: $command"
            ;;
    esac
done

echo "Goodbye!"

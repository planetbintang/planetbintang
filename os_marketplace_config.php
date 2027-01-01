<?php
/**
 * Marketplace OS Download Links Configuration
 * Konfigurasi Marketplace untuk semua jenis OS dari archive/library
 * Bagian dari konfigurasi webserver
 */

// Definisi konstanta marketplace
define('MARKETPLACE_ENABLED', true);
define('MARKETPLACE_VERSION', '1.0.0');

/**
 * Kelas untuk mengelola marketplace OS download links
 */
class OSMarketplace {
    
    // Daftar lengkap OS dari berbagai sumber archive
    private static $osCategories = [
        'linux' => [
            'name' => 'Linux Distributions',
            'icon' => 'fa-linux',
            'distributions' => [
                'ubuntu' => [
                    'name' => 'Ubuntu',
                    'versions' => [
                        '24.04 LTS' => [
                            'main' => 'https://releases.ubuntu.com/24.04/ubuntu-24.04-desktop-amd64.iso',
                            'alternate' => 'https://cdimage.ubuntu.com/releases/24.04/release/',
                            'cloud' => 'https://cloud-images.ubuntu.com/releases/24.04/release/'
                        ],
                        '22.04 LTS' => [
                            'main' => 'https://releases.ubuntu.com/22.04/ubuntu-22.04.4-desktop-amd64.iso',
                            'alternate' => 'https://cdimage.ubuntu.com/releases/22.04/release/',
                            'cloud' => 'https://cloud-images.ubuntu.com/releases/22.04/release/'
                        ],
                        '20.04 LTS' => [
                            'main' => 'https://releases.ubuntu.com/20.04/ubuntu-20.04.6-desktop-amd64.iso',
                            'mirror' => 'https://mirror.ubuntu.com/releases/20.04/'
                        ]
                    ],
                    'architecture' => ['amd64', 'i386', 'arm64', 'armhf']
                ],
                'debian' => [
                    'name' => 'Debian',
                    'versions' => [
                        '12 (Bookworm)' => [
                            'main' => 'https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/',
                            'netinst' => 'https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/debian-12.*.0-amd64-netinst.iso',
                            'complete' => 'https://cdimage.debian.org/debian-cd/current/amd64/iso-bdrc/'
                        ],
                        '11 (Bullseye)' => [
                            'main' => 'https://cdimage.debian.org/cdimage/archive/11.*/amd64/iso-cd/'
                        ]
                    ],
                    'architecture' => ['amd64', 'i386', 'arm64', 'armel', 'armhf']
                ],
                'centos' => [
                    'name' => 'CentOS/RHEL',
                    'versions' => [
                        'Stream 9' => [
                            'main' => 'https://mirror.centos.org/centos/9-stream/BaseOS/x86_64/iso/',
                            'boot' => 'https://mirror.centos.org/centos/9-stream/BaseOS/x86_64/iso/CentOS-Stream-9-*-x86_64-boot.iso'
                        ],
                        'Stream 8' => [
                            'main' => 'https://mirror.centos.org/centos/8-stream/BaseOS/x86_64/iso/'
                        ]
                    ],
                    'architecture' => ['x86_64', 'aarch64']
                ],
                'fedora' => [
                    'name' => 'Fedora',
                    'versions' => [
                        '40' => [
                            'workstation' => 'https://download.fedoraproject.org/pub/fedora/linux/releases/40/Workstation/x86_64/iso/',
                            'server' => 'https://download.fedoraproject.org/pub/fedora/linux/releases/40/Server/x86_64/iso/',
                            'silverblue' => 'https://download.fedoraproject.org/pub/fedora/linux/releases/40/Silverblue/x86_64/iso/'
                        ],
                        '39' => [
                            'workstation' => 'https://download.fedoraproject.org/pub/fedora/linux/releases/39/Workstation/x86_64/iso/'
                        ]
                    ],
                    'architecture' => ['x86_64', 'aarch64']
                ],
                'arch' => [
                    'name' => 'Arch Linux',
                    'versions' => [
                        'Latest' => [
                            'main' => 'https://archlinux.org/download/',
                            'mirror' => 'https://mirrors.edge.kernel.org/archlinux/iso/latest/',
                            'direct' => 'https://geo.mirror.pkgbuild.com/iso/latest/archlinux-x86_64.iso'
                        ]
                    ],
                    'architecture' => ['x86_64']
                ],
                'opensuse' => [
                    'name' => 'openSUSE',
                    'versions' => [
                        'Leap 15.5' => [
                            'dvd' => 'https://download.opensuse.org/distribution/leap/15.5/iso/openSUSE-Leap-15.5-DVD-x86_64.iso',
                            'net' => 'https://download.opensuse.org/distribution/leap/15.5/iso/openSUSE-Leap-15.5-NET-x86_64.iso'
                        ],
                        'Tumbleweed' => [
                            'dvd' => 'https://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-DVD-x86_64-Snapshot*.iso'
                        ]
                    ],
                    'architecture' => ['x86_64']
                ],
                'kali' => [
                    'name' => 'Kali Linux',
                    'versions' => [
                        'Latest' => [
                            'installer' => 'https://cdimage.kali.org/kali-2024.*/kali-linux-2024.*-installer-amd64.iso',
                            'live' => 'https://cdimage.kali.org/kali-2024.*/kali-linux-2024.*-live-amd64.iso',
                            'virtual' => 'https://cdimage.kali.org/kali-2024.*/kali-linux-2024.*-vmware-amd64.7z'
                        ]
                    ],
                    'architecture' => ['amd64', 'arm64']
                ],
                'linuxmint' => [
                    'name' => 'Linux Mint',
                    'versions' => [
                        '21.3 Virginia' => [
                            'cinnamon' => 'https://mirror.clarkson.edu/linuxmint/stable/21.3/linuxmint-21.3-cinnamon-64bit.iso',
                            'mate' => 'https://mirror.clarkson.edu/linuxmint/stable/21.3/linuxmint-21.3-mate-64bit.iso',
                            'xfce' => 'https://mirror.clarkson.edu/linuxmint/stable/21.3/linuxmint-21.3-xfce-64bit.iso'
                        ]
                    ],
                    'architecture' => ['64-bit']
                ],
                'alpine' => [
                    'name' => 'Alpine Linux',
                    'versions' => [
                        '3.19' => [
                            'standard' => 'https://dl-cdn.alpinelinux.org/alpine/v3.19/releases/x86_64/alpine-standard-3.19.0-x86_64.iso',
                            'extended' => 'https://dl-cdn.alpinelinux.org/alpine/v3.19/releases/x86_64/alpine-extended-3.19.0-x86_64.iso',
                            'virt' => 'https://dl-cdn.alpinelinux.org/alpine/v3.19/releases/x86_64/alpine-virt-3.19.0-x86_64.iso'
                        ]
                    ],
                    'architecture' => ['x86_64', 'aarch64', 'armv7']
                ],
                'rocky' => [
                    'name' => 'Rocky Linux',
                    'versions' => [
                        '9' => [
                            'dvd' => 'https://download.rockylinux.org/pub/rocky/9/isos/x86_64/Rocky-9.*-x86_64-dvd.iso',
                            'boot' => 'https://download.rockylinux.org/pub/rocky/9/isos/x86_64/Rocky-9.*-x86_64-boot.iso',
                            'minimal' => 'https://download.rockylinux.org/pub/rocky/9/isos/x86_64/Rocky-9.*-x86_64-minimal.iso'
                        ],
                        '8' => [
                            'dvd' => 'https://download.rockylinux.org/pub/rocky/8/isos/x86_64/Rocky-8.*-x86_64-dvd.iso'
                        ]
                    ],
                    'architecture' => ['x86_64', 'aarch64']
                ],
                'almalinux' => [
                    'name' => 'AlmaLinux',
                    'versions' => [
                        '9' => [
                            'dvd' => 'https://repo.almalinux.org/almalinux/9/isos/x86_64/AlmaLinux-9.*-x86_64-dvd.iso',
                            'boot' => 'https://repo.almalinux.org/almalinux/9/isos/x86_64/AlmaLinux-9.*-x86_64-boot.iso',
                            'minimal' => 'https://repo.almalinux.org/almalinux/9/isos/x86_64/AlmaLinux-9.*-x86_64-minimal.iso'
                        ]
                    ],
                    'architecture' => ['x86_64', 'aarch64']
                ]
            ]
        ],
        'windows' => [
            'name' => 'Windows',
            'icon' => 'fa-windows',
            'distributions' => [
                'windows11' => [
                    'name' => 'Windows 11',
                    'versions' => [
                        'Latest' => [
                            'iso' => 'https://www.microsoft.com/software-download/windows11',
                            'media_creation_tool' => 'https://go.microsoft.com/fwlink/?linkid=2156295'
                        ]
                    ],
                    'architecture' => ['x64', 'ARM64']
                ],
                'windows10' => [
                    'name' => 'Windows 10',
                    'versions' => [
                        'Latest' => [
                            'iso' => 'https://www.microsoft.com/software-download/windows10',
                            'media_creation_tool' => 'https://go.microsoft.com/fwlink/?LinkId=2265055'
                        ]
                    ],
                    'architecture' => ['x64', 'x86', 'ARM64']
                ],
                'windows_server' => [
                    'name' => 'Windows Server',
                    'versions' => [
                        '2022' => [
                            'evaluation' => 'https://www.microsoft.com/evalcenter/download-windows-server-2022'
                        ],
                        '2019' => [
                            'evaluation' => 'https://www.microsoft.com/evalcenter/download-windows-server-2019'
                        ]
                    ],
                    'architecture' => ['x64']
                ]
            ]
        ],
        'macos' => [
            'name' => 'macOS',
            'icon' => 'fa-apple',
            'distributions' => [
                'sonoma' => [
                    'name' => 'macOS Sonoma',
                    'versions' => [
                        '14.x' => [
                            'app_store' => 'https://apps.apple.com/app/macos-sonoma/id6450596393',
                            'recovery' => 'https://support.apple.com/en-us/HT202762'
                        ]
                    ],
                    'architecture' => ['Apple Silicon', 'Intel']
                ],
                'ventura' => [
                    'name' => 'macOS Ventura',
                    'versions' => [
                        '13.x' => [
                            'app_store' => 'https://apps.apple.com/app/macos-ventura/id1638787999'
                        ]
                    ],
                    'architecture' => ['Apple Silicon', 'Intel']
                ],
                'monterey' => [
                    'name' => 'macOS Monterey',
                    'versions' => [
                        '12.x' => [
                            'app_store' => 'https://apps.apple.com/app/macos-monterey/id1576738294'
                        ]
                    ],
                    'architecture' => ['Apple Silicon', 'Intel']
                ]
            ]
        ],
        'bsd' => [
            'name' => 'BSD Systems',
            'icon' => 'fa-server',
            'distributions' => [
                'freebsd' => [
                    'name' => 'FreeBSD',
                    'versions' => [
                        '14.0' => [
                            'dvd' => 'https://download.freebsd.org/releases/amd64/amd64/ISO-IMAGES/14.0/FreeBSD-14.0-RELEASE-amd64-dvd1.iso',
                            'disc1' => 'https://download.freebsd.org/releases/amd64/amd64/ISO-IMAGES/14.0/FreeBSD-14.0-RELEASE-amd64-disc1.iso',
                            'memstick' => 'https://download.freebsd.org/releases/amd64/amd64/ISO-IMAGES/14.0/FreeBSD-14.0-RELEASE-amd64-memstick.img'
                        ],
                        '13.2' => [
                            'dvd' => 'https://download.freebsd.org/releases/amd64/amd64/ISO-IMAGES/13.2/FreeBSD-13.2-RELEASE-amd64-dvd1.iso'
                        ]
                    ],
                    'architecture' => ['amd64', 'i386', 'arm64']
                ],
                'openbsd' => [
                    'name' => 'OpenBSD',
                    'versions' => [
                        '7.4' => [
                            'iso' => 'https://cdn.openbsd.org/pub/OpenBSD/7.4/amd64/install74.iso',
                            'img' => 'https://cdn.openbsd.org/pub/OpenBSD/7.4/amd64/INSTALL74.amd64.img'
                        ]
                    ],
                    'architecture' => ['amd64', 'i386']
                ],
                'netbsd' => [
                    'name' => 'NetBSD',
                    'versions' => [
                        '10.0' => [
                            'iso' => 'https://cdn.netbsd.org/pub/NetBSD/NetBSD-10.0/amd64/iso/NetBSD-10.0-amd64.iso',
                            'img' => 'https://cdn.netbsd.org/pub/NetBSD/NetBSD-10.0/amd64/installation/netbsd-10.0-amd64-install.img.gz'
                        ]
                    ],
                    'architecture' => ['amd64', 'i386', 'arm64']
                ],
                'dragonfly' => [
                    'name' => 'DragonFly BSD',
                    'versions' => [
                        '6.4.0' => [
                            'iso' => 'https://mirror.dragonflybsd.org/iso-images/dragonfly-v6.4.0_REL_x86_64.iso'
                        ]
                    ],
                    'architecture' => ['x86_64']
                ]
            ]
        ],
        'unix' => [
            'name' => 'Unix Systems',
            'icon' => 'fa-terminal',
            'distributions' => [
                'solaris' => [
                    'name' => 'Oracle Solaris',
                    'versions' => [
                        '11.4' => [
                            'text' => 'https://edelivery.oracle.com/otn/solaris/solaris114-text-x86.iso',
                            'full' => 'https://edelivery.oracle.com/otn/solaris/solaris114-full-x86.iso'
                        ]
                    ],
                    'architecture' => ['x86', 'SPARC']
                ],
                'illumos' => [
                    'name' => 'illumos',
                    'versions' => [
                        'OmniOS' => [
                            'server' => 'https://omnios.org/downloads.php'
                        ],
                        'OpenIndiana' => [
                            'hip' => 'https://get.openindiana.org/',
                            'oi-hipster' => 'https://github.com/OpenIndiana/oi-hipster/releases'
                        ]
                    ],
                    'architecture' => ['x86_64']
                ]
            ]
        ],
        'mobile' => [
            'name' => 'Mobile OS',
            'icon' => 'fa-mobile-alt',
            'distributions' => [
                'android' => [
                    'name' => 'Android',
                    'versions' => [
                        'AOSP' => [
                            'source' => 'https://source.android.com/setup/build/downloading',
                            'factory_images' => 'https://developers.google.com/android/images',
                            'generic_x86' => 'https://source.android.com/setup/start/generic-images'
                        ],
                        'LineageOS' => [
                            'downloads' => 'https://download.lineageos.org/',
                            'wiki' => 'https://wiki.lineageos.org/devices/'
                        ],
                        '/e/OS' => [
                            'downloads' => 'https://doc.e.foundation/support-topics/get-e-os'
                        ]
                    ],
                    'architecture' => ['ARM', 'ARM64', 'x86', 'x86_64']
                ],
                'ios' => [
                    'name' => 'iOS/iPadOS',
                    'versions' => [
                        'Latest' => [
                            'ipsw' => 'https://ipsw.me/',
                            'restore' => 'https://support.apple.com/en-us/HT201252'
                        ]
                    ],
                    'architecture' => ['ARM64']
                ],
                'grapheneos' => [
                    'name' => 'GrapheneOS',
                    'versions' => [
                        'stable' => [
                            'factory' => 'https://releases.grapheneos.org/',
                            'web_installer' => 'https://grapheneos.org/install/web'
                        ]
                    ],
                    'architecture' => ['Pixel devices']
                ],
                'calyxos' => [
                    'name' => 'CalyxOS',
                    'versions' => [
                        'stable' => [
                            'factory' => 'https://calyxos.org/install/',
                            'ota' => 'https://ota.calyxos.org/'
                        ]
                    ],
                    'architecture' => ['Pixel devices']
                ]
            ]
        ],
        'embedded' => [
            'name' => 'Embedded & IoT',
            'icon' => fa-microchip',
            'distributions' => [
                'raspbian' => [
                    'name' => 'Raspberry Pi OS',
                    'versions' => [
                        'Bookworm' => [
                            'desktop' => 'https://downloads.raspberrypi.org/raspios_latest_armhf/images/',
                            'lite' => 'https://downloads.raspberrypi.org/raspios_lite_latest_armhf/images/',
                            '64bit' => 'https://downloads.raspberrypi.org/raspios_latest_arm64/images/'
                        ]
                    ],
                    'architecture' => ['armhf', 'arm64']
                ],
                'ubuntu_core' => [
                    'name' => 'Ubuntu Core',
                    'versions' => [
                        '24' => [
                            'pi' => 'https://cdimage.ubuntu.com/ubuntu-core/24/stable/current/ubuntu-core-24-arm64+raspi.img.xz',
                            'intel' => 'https://cdimage.ubuntu.com/ubuntu-core/24/stable/current/ubuntu-core-24-amd64.img.xz'
                        ]
                    ],
                    'architecture' => ['arm64', 'amd64']
                ],
                'openwrt' => [
                    'name' => 'OpenWrt',
                    'versions' => [
                        '23.05' => [
                            'x86' => 'https://downloads.openwrt.org/releases/23.05/targets/x86/64/',
                            'arm' => 'https://downloads.openwrt.org/releases/23.05/targets/'
                        ]
                    ],
                    'architecture' => ['Multiple']
                ],
                'ddwrt' => [
                    'name' => 'DD-WRT',
                    'versions' => [
                        'latest' => [
                            'firmware' => 'https://dd-wrt.com/support/router-database/',
                            'ftp' => 'ftp://ftp.dd-wrt.com/betas/'
                        ]
                    ],
                    'architecture' => ['Multiple routers']
                ],
                'pfSense' => [
                    'name' => 'pfSense',
                    'versions' => [
                        '2.7.2' => [
                            'amd64' => 'https://frafiles.netgate.com/mirror/downloads/pfSense-CE-2.7.2-RELEASE-amd64.iso.gz',
                            'memstick' => 'https://frafiles.netgate.com/mirror/downloads/pfSense-CE-2.7.2-RELEASE-amd64-memstick.img.gz'
                        ]
                    ],
                    'architecture' => ['amd64']
                ],
                'opnsense' => [
                    'name' => 'OPNsense',
                    'versions' => [
                        '24.1' => [
                            'dvd' => 'https://mirror.opnsense.org/ISO/OPNsense-24.1-openssl-dvd-amd64.iso',
                            'vga' => 'https://mirror.opnsense.org/ISO/OPNsense-24.1-openssl-vga-amd64.img'
                        ]
                    ],
                    'architecture' => ['amd64']
                ]
            ]
        ],
        'containers' => [
            'name' => 'Container & Virtualization',
            'icon' => 'fa-box',
            'distributions' => [
                'docker_images' => [
                    'name' => 'Docker Images',
                    'versions' => [
                        'official' => [
                            'hub' => 'https://hub.docker.com/',
                            'alpine' => 'https://hub.docker.com/_/alpine',
                            'ubuntu' => 'https://hub.docker.com/_/ubuntu',
                            'debian' => 'https://hub.docker.com/_/debian'
                        ]
                    ]
                ],
                'lxc' => [
                    'name' => 'LXC/LXD Images',
                    'versions' => [
                        'images' => [
                            'ubuntu' => 'https://images.linuxcontainers.org/images/',
                            'debian' => 'https://images.linuxcontainers.org/images/debian/'
                        ]
                    ]
                ],
                'proxmox' => [
                    'name' => 'Proxmox VE',
                    'versions' => [
                        '8.1' => [
                            'iso' => 'https://enterprise.proxmox.com/iso/proxmox-ve_8.1-1.iso',
                            'sdk' => 'https://pve.proxmox.com/wiki/SDK'
                        ]
                    ],
                    'architecture' => ['x86_64']
                ],
                'esxi' => [
                    'name' => 'VMware ESXi',
                    'versions' => [
                        '8.0' => [
                            'iso' => 'https://customerconnect.vmware.com/downloads/info/slug/datacenter-cloud-infrastructure/vmware-vsphere-hypervisor-esxi/8_0'
                        ],
                        '7.0' => [
                            'iso' => 'https://customerconnect.vmware.com/downloads/info/slug/datacenter-cloud-infrastructure/vmware-vsphere-hypervisor-esxi/7_0'
                        ]
                    ],
                    'architecture' => ['x86_64']
                ],
                'virtualbox' => [
                    'name' => 'VirtualBox',
                    'versions' => [
                        '7.0' => [
                            'windows' => 'https://download.virtualbox.org/virtualbox/7.0.14/VirtualBox-7.0.14-161095-Win.exe',
                            'linux' => 'https://download.virtualbox.org/virtualbox/7.0.14/VirtualBox-7.0_7.0.14_161095_Ubuntu_jammy_amd64.deb',
                            'mac' => 'https://download.virtualbox.org/virtualbox/7.0.14/VirtualBox-7.0.14-161095-OSX.dmg'
                        ]
                    ],
                    'architecture' => ['Multiple']
                ],
                'qemu' => [
                    'name' => 'QEMU',
                    'versions' => [
                        '8.2' => [
                            'source' => 'https://download.qemu.org/qemu-8.2.0.tar.xz',
                            'docs' => 'https://www.qemu.org/download/'
                        ]
                    ],
                    'architecture' => ['Multiple']
                ]
            ]
        ],
        'specialized' => [
            'name' => 'Specialized OS',
            'icon' => 'fa-star',
            'distributions' => [
                'tails' => [
                    'name' => 'Tails',
                    'versions' => [
                        '6.0' => [
                            'iso' => 'https://tails.net/torrents/files/tails-amd64-6.0.iso.torrent',
                            'usb' => 'https://tails.net/install/index.en.html'
                        ]
                    ],
                    'architecture' => ['amd64']
                ],
                'whonix' => [
                    'name' => 'Whonix',
                    'versions' => [
                        '17' => [
                            'ova' => 'https://www.whonix.org/wiki/Download',
                            'kvm' => 'https://www.whonix.org/wiki/KVM'
                        ]
                    ],
                    'architecture' => ['amd64']
                ],
                'gparted' => [
                    'name' => 'GParted Live',
                    'versions' => [
                        '1.6.0' => [
                            'iso' => 'https://sourceforge.net/projects/gparted/files/gparted-live-stable/1.6.0-1/gparted-live-1.6.0-1.iso/download'
                        ]
                    ],
                    'architecture' => ['i686']
                ],
                'clonezilla' => [
                    'name' => 'Clonezilla',
                    'versions' => [
                        '3.1.3' => [
                            'iso' => 'https://clonezilla.org/downloads.php',
                            'alternative' => 'https://sourceforge.net/projects/clonezilla/files/clonezilla_live_alternative/'
                        ]
                    ],
                    'architecture' => ['amd64', 'i686']
                ],
                'systemrescue' => [
                    'name' => 'SystemRescue',
                    'versions' => [
                        '11.00' => [
                            'iso' => 'https://sourceforge.net/projects/systemrescuecd/files/sysresccd-x86/11.00/systemrescue-11.00-amd64.iso/download'
                        ]
                    ],
                    'architecture' => ['x86_64']
                ],
                'nixos' => [
                    'name' => 'NixOS',
                    'versions' => [
                        '23.11' => [
                            'gnome' => 'https://channels.nixos.org/nixos-23.11/latest-nixos-gnome-x86_64-linux.iso',
                            'plasma' => 'https://channels.nixos.org/nixos-23.11/latest-nixos-plasma5-x86_64-linux.iso',
                            'sd_image' => 'https://channels.nixos.org/nixos-23.11/latest-nixos-sd-image-aarch64-linux.img.zst'
                        ]
                    ],
                    'architecture' => ['x86_64', 'aarch64']
                ],
                'gentoo' => [
                    'name' => 'Gentoo',
                    'versions' => [
                        '20240121' => [
                            'iso' => 'https://distfiles.gentoo.org/releases/amd64/autobuilds/current-iso/',
                            'stage3' => 'https://distfiles.gentoo.org/releases/amd64/autobuilds/current-stage3/'
                        ]
                    ],
                    'architecture' => ['amd64', 'arm64']
                ]
            ]
        ]
    ];

    /**
     * Dapatkan semua kategori OS
     */
    public static function getCategories() {
        return array_keys(self::$osCategories);
    }

    /**
     * Dapatkan detail kategori
     */
    public static function getCategoryDetails($category) {
        if (isset(self::$osCategories[$category])) {
            return self::$osCategories[$category];
        }
        return null;
    }

    /**
     * Dapatkan semua distribusi dalam kategori
     */
    public static function getDistributions($category) {
        if (isset(self::$osCategories[$category]['distributions'])) {
            return self::$osCategories[$category]['distributions'];
        }
        return [];
    }

    /**
     * Cari OS berdasarkan nama
     */
    public static function searchOS($query) {
        $results = [];
        $query = strtolower($query);
        
        foreach (self::$osCategories as $categoryKey => $category) {
            foreach ($category['distributions'] as $distKey => $dist) {
                if (strpos(strtolower($dist['name']), $query) !== false) {
                    $results[] = [
                        'category' => $categoryKey,
                        'key' => $distKey,
                        'name' => $dist['name'],
                        'icon' => $category['icon']
                    ];
                }
            }
        }
        
        return $results;
    }

    /**
     * Dapatkan link download untuk OS tertentu
     */
    public static function getDownloadLinks($category, $distribution) {
        if (isset(self::$osCategories[$category]['distributions'][$distribution])) {
            return self::$osCategories[$category]['distributions'][$distribution];
        }
        return null;
    }

    /**
     * Render HTML untuk marketplace
     */
    public static function renderMarketplace() {
        $html = '<div class="marketplace-container">' . PHP_EOL;
        $html .= '    <h2><i class="fas fa-store"></i> OS Download Marketplace</h2>' . PHP_EOL;
        $html .= '    <p class="marketplace-description">Download berbagai sistem operasi dari archive dan library resmi</p>' . PHP_EOL;
        
        foreach (self::$osCategories as $categoryKey => $category) {
            $html .= '    <section class="marketplace-category" id="category-' . $categoryKey . '">' . PHP_EOL;
            $html .= '        <h3><i class="fas ' . $category['icon'] . '"></i> ' . htmlspecialchars($category['name']) . '</h3>' . PHP_EOL;
            $html .= '        <div class="marketplace-grid">' . PHP_EOL;
            
            foreach ($category['distributions'] as $distKey => $dist) {
                $html .= '            <div class="marketplace-item">' . PHP_EOL;
                $html .= '                <div class="item-header">' . PHP_EOL;
                $html .= '                    <h4>' . htmlspecialchars($dist['name']) . '</h4>' . PHP_EOL;
                $html .= '                    <span class="architecture-badge">' . implode(', ', $dist['architecture']) . '</span>' . PHP_EOL;
                $html .= '                </div>' . PHP_EOL;
                $html .= '                <div class="item-versions">' . PHP_EOL;
                
                foreach ($dist['versions'] as $version => $links) {
                    $html .= '                    <div class="version-group">' . PHP_EOL;
                    $html .= '                        <h5>' . htmlspecialchars($version) . '</h5>' . PHP_EOL;
                    $html .= '                        <ul class="download-links">' . PHP_EOL;
                    
                    foreach ($links as $linkType => $url) {
                        $html .= '                            <li>' . PHP_EOL;
                        $html .= '                                <a href="' . htmlspecialchars($url) . '" target="_blank" rel="noopener noreferrer" class="download-btn">' . PHP_EOL;
                        $html .= '                                    <i class="fas fa-download"></i> ' . ucfirst(str_replace('_', ' ', $linkType)) . PHP_EOL;
                        $html .= '                                </a>' . PHP_EOL;
                        $html .= '                            </li>' . PHP_EOL;
                    }
                    
                    $html .= '                        </ul>' . PHP_EOL;
                    $html .= '                    </div>' . PHP_EOL;
                }
                
                $html .= '                </div>' . PHP_EOL;
                $html .= '            </div>' . PHP_EOL;
            }
            
            $html .= '        </div>' . PHP_EOL;
            $html .= '    </section>' . PHP_EOL;
        }
        
        $html .= '</div>' . PHP_EOL;
        
        return $html;
    }

    /**
     * Generate JSON API response
     */
    public static function toJSON() {
        return json_encode([
            'status' => 'success',
            'version' => MARKETPLACE_VERSION,
            'categories' => self::$osCategories,
            'total_categories' => count(self::$osCategories),
            'generated_at' => date('Y-m-d H:i:s')
        ], JSON_PRETTY_PRINT);
    }

    /**
     * Export konfigurasi untuk webserver
     */
    public static function exportWebserverConfig($format = 'nginx') {
        $config = '';
        
        if ($format === 'nginx') {
            $config .= "# OS Marketplace Configuration for Nginx\n";
            $config .= "# Generated: " . date('Y-m-d H:i:s') . "\n\n";
            $config .= "location /marketplace {\n";
            $config .= "    alias /path/to/marketplace;\n";
            $config .= "    index index.php;\n";
            $config .= "}\n\n";
            $config .= "# Proxy settings for external download mirrors\n";
            $config .= "location /downloads/ {\n";
            $config .= "    proxy_pass https://mirror.example.com/;\n";
            $config .= "    proxy_cache_valid 200 1d;\n";
            $config .= "    proxy_buffering on;\n";
            $config .= "}\n";
        } elseif ($format === 'apache') {
            $config .= "# OS Marketplace Configuration for Apache\n";
            $config .= "# Generated: " . date('Y-m-d H:i:s') . "\n\n";
            $config .= "<Directory \"/path/to/marketplace\">\n";
            $config .= "    Options Indexes FollowSymLinks\n";
            $config .= "    AllowOverride All\n";
            $config .= "    Require all granted\n";
            $config .= "</Directory>\n\n";
            $config .= "# Rewrite rules for clean URLs\n";
            $config .= "RewriteEngine On\n";
            $config .= "RewriteRule ^marketplace$ marketplace/index.php [L]\n";
        }
        
        return $config;
    }
}

// Fungsi helper untuk menampilkan marketplace
function displayMarketplace() {
    echo OSMarketplace::renderMarketplace();
}

// Fungsi helper untuk mendapatkan data JSON
function getMarketplaceJSON() {
    header('Content-Type: application/json');
    echo OSMarketplace::toJSON();
    exit;
}

// Auto-initialize jika di-include
if (MARKETPLACE_ENABLED) {
    // Bisa ditambahkan logic inisialisasi di sini
}

// CustomOS Core System Functions
// Debian GNU/Linux 12 (bookworm) - Kernel: 4.19.91-c8dfc93.al7.x86_64

class CustomOS {
    constructor() {
        this.windows = [];
        this.activeWindow = null;
        this.windowIdCounter = 0;
        this.apps = {};
        this.fileSystem = {
            '/home/customuser': {
                type: 'folder',
                children: {
                    'Documents': { type: 'folder', children: {} },
                    'Downloads': { type: 'folder', children: {} },
                    'Pictures': { type: 'folder', children: {} },
                    'Music': { type: 'folder', children: {} },
                    'Videos': { type: 'folder', children: {} },
                    'Desktop': { type: 'folder', children: {} },
                    'welcome.txt': { 
                        type: 'file', 
                        content: 'Selamat datang di CustomOS!\n\nDistribusi: Debian GNU/Linux 12 (bookworm)\nKernel: 4.19.91-c8dfc93.al7.x86_64\nArsitektur: x86_64\n\nSistem operasi kustom Anda siap digunakan.'
                    }
                }
            }
        };
        this.currentPath = '/home/customuser';
        this.clipboard = '';
        
        this.init();
    }

    init() {
        // Boot sequence
        setTimeout(() => {
            document.getElementById('boot-screen').classList.add('hidden');
            document.getElementById('login-screen').classList.remove('hidden');
        }, 3500);

        // Login form handler
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Start button
        document.getElementById('start-btn').addEventListener('click', () => {
            this.toggleStartMenu();
        });

        // Power button
        document.getElementById('power-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.togglePowerMenu();
        });

        // Clock update
        setInterval(() => this.updateClock(), 1000);
        this.updateClock();

        // Desktop icon handlers
        document.querySelectorAll('.desktop-icon').forEach(icon => {
            icon.addEventListener('dblclick', () => {
                const app = icon.dataset.app;
                this.launchApp(app);
            });
        });

        // Close menus when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#start-menu') && !e.target.closest('#start-btn')) {
                document.getElementById('start-menu').classList.add('hidden');
            }
            if (!e.target.closest('#power-menu') && !e.target.closest('#power-btn')) {
                document.getElementById('power-menu').classList.add('hidden');
            }
        });

        // Start menu app handlers
        document.querySelectorAll('.app-item').forEach(item => {
            item.addEventListener('click', () => {
                const app = item.dataset.app;
                this.launchApp(app);
                this.toggleStartMenu();
            });
        });

        // Power menu handlers
        document.getElementById('shutdown-opt').addEventListener('click', () => this.shutdown());
        document.getElementById('restart-opt').addEventListener('click', () => this.restart());
        document.getElementById('logout-opt').addEventListener('click', () => this.logout());
        document.getElementById('lock-btn').addEventListener('click', () => this.lock());
        document.getElementById('restart-btn').addEventListener('click', () => this.restart());
        document.getElementById('shutdown-btn').addEventListener('click', () => this.shutdown());

        // Initialize apps
        this.initializeApps();

        console.log('CustomOS initialized successfully!');
        console.log('System: Debian GNU/Linux 12 (bookworm)');
        console.log('Kernel: 4.19.91-c8dfc93.al7.x86_64');
        console.log('Architecture: x86_64');
    }

    handleLogin() {
        const password = document.getElementById('password').value;
        if (password === 'custompass') {
            document.getElementById('login-screen').classList.add('hidden');
            document.getElementById('desktop').classList.remove('hidden');
            this.showNotification('Selamat datang, customuser!', 'success');
        } else {
            this.showNotification('Password salah!', 'error');
            document.getElementById('password').value = '';
            document.getElementById('password').focus();
        }
    }

    toggleStartMenu() {
        const menu = document.getElementById('start-menu');
        menu.classList.toggle('hidden');
        document.getElementById('power-menu').classList.add('hidden');
    }

    togglePowerMenu() {
        const menu = document.getElementById('power-menu');
        menu.classList.toggle('hidden');
        document.getElementById('start-menu').classList.add('hidden');
    }

    updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const clockElement = document.getElementById('clock');
        if (clockElement) {
            clockElement.querySelector('span').textContent = `${hours}:${minutes}`;
        }
    }

    launchApp(appName) {
        if (this.apps[appName]) {
            const windowId = this.createWindow(appName);
            if (this.apps[appName].init) {
                this.apps[appName].init(windowId);
            }
        } else {
            this.showNotification(`Aplikasi ${appName} tidak ditemukan`, 'error');
        }
    }

    createWindow(appName) {
        const template = document.getElementById('window-template');
        const clone = template.content.cloneNode(true);
        const windowEl = clone.querySelector('.window');
        
        const windowId = `window-${this.windowIdCounter++}`;
        windowEl.id = windowId;
        
        const app = this.apps[appName];
        const title = app.title || appName;
        const icon = app.icon || 'fa-application';
        
        windowEl.querySelector('.window-title-text').textContent = title;
        windowEl.querySelector('.window-icon').className = `fas ${icon}`;
        windowEl.querySelector('.window-content').id = `content-${windowId}`;
        
        // Position window
        const offset = this.windows.length * 30 + 50;
        windowEl.style.top = `${offset}px`;
        windowEl.style.left = `${offset}px`;
        windowEl.style.width = app.width || '600px';
        windowEl.style.height = app.height || '400px';
        
        // Window controls
        windowEl.querySelector('.win-close').addEventListener('click', () => this.closeWindow(windowId));
        windowEl.querySelector('.win-minimize').addEventListener('click', () => this.minimizeWindow(windowId));
        windowEl.querySelector('.win-maximize').addEventListener('click', () => this.maximizeWindow(windowId));
        
        // Drag functionality
        this.makeDraggable(windowEl);
        
        // Bring to front on click
        windowEl.addEventListener('mousedown', () => this.bringToFront(windowId));
        
        document.getElementById('windows-container').appendChild(windowEl);
        this.windows.push({ id: windowId, appName, minimized: false });
        
        // Add to taskbar
        this.addToTaskbar(windowId, appName, title, icon);
        
        this.bringToFront(windowId);
        
        return windowId;
    }

    closeWindow(windowId) {
        const windowEl = document.getElementById(windowId);
        if (windowEl) {
            windowEl.remove();
            this.windows = this.windows.filter(w => w.id !== windowId);
            this.removeFromTaskbar(windowId);
            
            if (this.apps[this.windows[this.windows.length - 1]?.appName]) {
                const lastWindow = this.windows[this.windows.length - 1];
                this.bringToFront(lastWindow.id);
            }
        }
    }

    minimizeWindow(windowId) {
        const windowEl = document.getElementById(windowId);
        if (windowEl) {
            windowEl.classList.add('hidden');
            const win = this.windows.find(w => w.id === windowId);
            if (win) win.minimized = true;
            this.updateTaskbarItem(windowId, false);
        }
    }

    maximizeWindow(windowId) {
        const windowEl = document.getElementById(windowId);
        if (windowEl) {
            windowEl.classList.toggle('maximized');
        }
    }

    bringToFront(windowId) {
        const windowEl = document.getElementById(windowId);
        if (windowEl) {
            document.querySelectorAll('.window').forEach(w => w.style.zIndex = 1000);
            windowEl.style.zIndex = 1001;
            this.activeWindow = windowId;
            this.updateTaskbarActive(windowId);
        }
    }

    makeDraggable(element) {
        const header = element.querySelector('.window-header');
        let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        
        header.onmousedown = (e) => {
            if (e.target.closest('.window-controls')) return;
            e.preventDefault();
            pos3 = e.clientX;
            pos4 = e.clientY;
            document.onmouseup = () => {
                document.onmouseup = null;
                document.onmousemove = null;
            };
            document.onmousemove = (e) => {
                pos1 = pos3 - e.clientX;
                pos2 = pos4 - e.clientY;
                pos3 = e.clientX;
                pos4 = e.clientY;
                element.style.top = (element.offsetTop - pos2) + "px";
                element.style.left = (element.offsetLeft - pos1) + "px";
            };
        };
    }

    addToTaskbar(windowId, appName, title, icon) {
        const taskbarApps = document.getElementById('taskbar-apps');
        const item = document.createElement('div');
        item.className = 'taskbar-app-item active';
        item.id = `taskbar-${windowId}`;
        item.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${title}</span>
        `;
        item.addEventListener('click', () => {
            const win = this.windows.find(w => w.id === windowId);
            if (win.minimized) {
                const windowEl = document.getElementById(windowId);
                windowEl.classList.remove('hidden');
                win.minimized = false;
                this.bringToFront(windowId);
            } else if (this.activeWindow === windowId) {
                this.minimizeWindow(windowId);
            } else {
                this.bringToFront(windowId);
            }
        });
        taskbarApps.appendChild(item);
    }

    removeFromTaskbar(windowId) {
        const item = document.getElementById(`taskbar-${windowId}`);
        if (item) item.remove();
    }

    updateTaskbarItem(windowId, active) {
        const item = document.getElementById(`taskbar-${windowId}`);
        if (item) {
            item.classList.toggle('active', active);
        }
    }

    updateTaskbarActive(windowId) {
        document.querySelectorAll('.taskbar-app-item').forEach(item => {
            item.classList.remove('active');
        });
        const item = document.getElementById(`taskbar-${windowId}`);
        if (item) item.classList.add('active');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#f56565' : '#4299e1'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    shutdown() {
        this.showNotification('Sistem sedang dimatikan...', 'info');
        setTimeout(() => {
            document.body.innerHTML = `
                <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#1a202c;color:white;">
                    <div style="text-align:center;">
                        <i class="fas fa-power-off" style="font-size:60px;margin-bottom:20px;"></i>
                        <h2>Sistem Dimatikan</h2>
                        <p>CustomOS - Debian GNU/Linux 12</p>
                    </div>
                </div>
            `;
        }, 2000);
    }

    restart() {
        this.showNotification('Sistem sedang restart...', 'info');
        setTimeout(() => location.reload(), 2000);
    }

    logout() {
        this.showNotification('Logging out...', 'info');
        setTimeout(() => {
            document.getElementById('desktop').classList.add('hidden');
            document.getElementById('login-screen').classList.remove('hidden');
            document.getElementById('password').value = '';
            this.windows.forEach(w => this.closeWindow(w.id));
            this.windows = [];
        }, 1000);
    }

    lock() {
        this.showNotification('Sistem dikunci', 'info');
        setTimeout(() => {
            document.getElementById('desktop').classList.add('hidden');
            document.getElementById('login-screen').classList.remove('hidden');
            document.getElementById('password').value = '';
            document.getElementById('password').focus();
        }, 1000);
    }

    initializeApps() {
        // Apps will be registered by customos_apps.js
        console.log('App system ready');
    }

    // File system operations
    readFile(path) {
        const parts = path.split('/').filter(p => p);
        let current = this.fileSystem['/home/customuser'];
        
        for (let i = 1; i < parts.length; i++) {
            if (current.children && current.children[parts[i]]) {
                current = current.children[parts[i]];
            } else {
                return null;
            }
        }
        
        return current.type === 'file' ? current.content : null;
    }

    writeFile(path, content) {
        const parts = path.split('/').filter(p => p);
        let current = this.fileSystem['/home/customuser'];
        
        for (let i = 1; i < parts.length - 1; i++) {
            if (current.children && current.children[parts[i]]) {
                current = current.children[parts[i]];
            } else {
                return false;
            }
        }
        
        const fileName = parts[parts.length - 1];
        if (current.children) {
            current.children[fileName] = { type: 'file', content };
            return true;
        }
        return false;
    }

    listDirectory(path) {
        const parts = path.split('/').filter(p => p);
        let current = this.fileSystem['/home/customuser'];
        
        for (let i = 1; i < parts.length; i++) {
            if (current.children && current.children[parts[i]]) {
                current = current.children[parts[i]];
            } else {
                return null;
            }
        }
        
        if (current.type === 'folder' && current.children) {
            return Object.keys(current.children).map(name => ({
                name,
                type: current.children[name].type
            }));
        }
        return null;
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize OS when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.customOS = new CustomOS();
});

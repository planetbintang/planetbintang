// CustomOS Applications Registry
// Complete application definitions for CustomOS

// Register applications when OS is ready
document.addEventListener('DOMContentLoaded', () => {
    if (window.customOS) {
        window.customOS.apps = {
            filemanager: {
                title: 'File Manager',
                icon: 'fa-folder',
                width: '700px',
                height: '500px',
                init: (windowId) => FileManagerApp.init(windowId)
            },
            terminal: {
                title: 'Terminal',
                icon: 'fa-terminal',
                width: '650px',
                height: '450px',
                init: (windowId) => TerminalApp.init(windowId)
            },
            browser: {
                title: 'Web Browser',
                icon: 'fa-globe',
                width: '800px',
                height: '600px',
                init: (windowId) => BrowserApp.init(windowId)
            },
            editor: {
                title: 'Text Editor',
                icon: 'fa-file-code',
                width: '600px',
                height: '450px',
                init: (windowId) => EditorApp.init(windowId)
            },
            calculator: {
                title: 'Calculator',
                icon: 'fa-calculator',
                width: '320px',
                height: '420px',
                init: (windowId) => CalculatorApp.init(windowId)
            },
            settings: {
                title: 'Settings',
                icon: 'fa-cog',
                width: '650px',
                height: '500px',
                init: (windowId) => SettingsApp.init(windowId)
            },
            monitor: {
                title: 'System Monitor',
                icon: 'fa-chart-line',
                width: '700px',
                height: '450px',
                init: (windowId) => MonitorApp.init(windowId)
            },
            about: {
                title: 'About System',
                icon: 'fa-info-circle',
                width: '500px',
                height: '400px',
                init: (windowId) => AboutApp.init(windowId)
            }
        };
        
        console.log('Applications registered successfully!');
    }
});

// File Manager Application
const FileManagerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="file-manager">
                <div class="fm-toolbar">
                    <button id="fm-back-${windowId}" class="fm-btn"><i class="fas fa-arrow-left"></i></button>
                    <button id="fm-forward-${windowId}" class="fm-btn"><i class="fas fa-arrow-right"></i></button>
                    <button id="fm-up-${windowId}" class="fm-btn"><i class="fas fa-arrow-up"></i></button>
                    <button id="fm-refresh-${windowId}" class="fm-btn"><i class="fas fa-redo"></i></button>
                    <div class="fm-path" id="fm-path-${windowId}">/home/customuser</div>
                    <button id="fm-home-${windowId}" class="fm-btn"><i class="fas fa-home"></i></button>
                </div>
                <div class="fm-content" id="fm-content-${windowId}">
                    <div class="fm-grid" id="fm-grid-${windowId}"></div>
                </div>
                <div class="fm-statusbar" id="fm-status-${windowId}">Ready</div>
            </div>
        `;
        
        FileManagerApp.loadDirectory(windowId, '/home/customuser');
        
        // Event handlers
        document.getElementById(`fm-home-${windowId}`).addEventListener('click', () => {
            FileManagerApp.loadDirectory(windowId, '/home/customuser');
        });
        
        document.getElementById(`fm-refresh-${windowId}`).addEventListener('click', () => {
            const path = document.getElementById(`fm-path-${windowId}`).textContent;
            FileManagerApp.loadDirectory(windowId, path);
        });
    },
    
    loadDirectory: (windowId, path) => {
        const os = window.customOS;
        const items = os.listDirectory(path);
        const grid = document.getElementById(`fm-grid-${windowId}`);
        const pathDisplay = document.getElementById(`fm-path-${windowId}`);
        const status = document.getElementById(`fm-status-${windowId}`);
        
        if (!items) {
            grid.innerHTML = '<p>Directory not found</p>';
            return;
        }
        
        pathDisplay.textContent = path;
        grid.innerHTML = '';
        
        items.forEach(item => {
            const el = document.createElement('div');
            el.className = 'fm-item';
            el.innerHTML = `
                <i class="fas ${item.type === 'folder' ? 'fa-folder' : 'fa-file'}"></i>
                <span>${item.name}</span>
            `;
            
            if (item.type === 'folder') {
                el.addEventListener('dblclick', () => {
                    const newPath = path === '/' ? `/${item.name}` : `${path}/${item.name}`;
                    FileManagerApp.loadDirectory(windowId, newPath);
                });
            } else {
                el.addEventListener('dblclick', () => {
                    const content = os.readFile(`${path}/${item.name}`);
                    if (content) {
                        os.launchApp('editor');
                        setTimeout(() => {
                            const lastWindow = os.windows[os.windows.length - 1];
                            const editorContent = document.getElementById(`content-${lastWindow.id}`);
                            if (editorContent) {
                                editorContent.querySelector('textarea').value = content;
                                editorContent.querySelector('.editor-filename').textContent = item.name;
                            }
                        }, 100);
                    }
                });
            }
            
            grid.appendChild(el);
        });
        
        status.textContent = `${items.length} item(s)`;
    }
};

// Browser Application
const BrowserApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="browser-app">
                <div class="browser-toolbar">
                    <button class="browser-btn" id="browser-back-${windowId}"><i class="fas fa-arrow-left"></i></button>
                    <button class="browser-btn" id="browser-forward-${windowId}"><i class="fas fa-arrow-right"></i></button>
                    <button class="browser-btn" id="browser-refresh-${windowId}"><i class="fas fa-redo"></i></button>
                    <input type="text" class="browser-url" id="browser-url-${windowId}" placeholder="Enter URL or search..." value="https://www.debian.org">
                    <button class="browser-btn" id="browser-go-${windowId}"><i class="fas fa-go"></i>Go</button>
                </div>
                <div class="browser-content" id="browser-frame-${windowId}">
                    <div class="browser-placeholder">
                        <i class="fas fa-globe" style="font-size:60px;margin-bottom:20px;"></i>
                        <h3>Web Browser</h3>
                        <p>Browse the web with CustomOS Browser</p>
                        <p style="margin-top:10px;color:#a0aec0;">Note: Actual web browsing requires backend integration</p>
                    </div>
                </div>
            </div>
        `;
        
        const urlInput = document.getElementById(`browser-url-${windowId}`);
        const goBtn = document.getElementById(`browser-go-${windowId}`);
        
        const navigate = () => {
            const url = urlInput.value;
            const frame = document.getElementById(`browser-frame-${windowId}`);
            
            if (url.startsWith('http')) {
                frame.innerHTML = `<iframe src="${url}" style="width:100%;height:100%;border:none;"></iframe>`;
            } else {
                frame.innerHTML = `
                    <div class="browser-placeholder">
                        <i class="fas fa-search" style="font-size:60px;margin-bottom:20px;"></i>
                        <h3>Searching for: ${url}</h3>
                        <p>Search functionality requires backend integration</p>
                    </div>
                `;
            }
        };
        
        goBtn.addEventListener('click', navigate);
        urlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') navigate();
        });
        
        document.getElementById(`browser-refresh-${windowId}`).addEventListener('click', () => {
            navigate();
        });
    }
};

// Text Editor Application
const EditorApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="editor-app">
                <div class="editor-toolbar">
                    <button class="editor-btn" id="editor-new-${windowId}"><i class="fas fa-file"></i> New</button>
                    <button class="editor-btn" id="editor-open-${windowId}"><i class="fas fa-folder-open"></i> Open</button>
                    <button class="editor-btn" id="editor-save-${windowId}"><i class="fas fa-save"></i> Save</button>
                    <span class="editor-filename" id="editor-filename-${windowId}">Untitled.txt</span>
                </div>
                <textarea class="editor-textarea" id="editor-textarea-${windowId}" placeholder="Start typing..."></textarea>
                <div class="editor-statusbar">
                    <span id="editor-cursor-${windowId}">Ln 1, Col 1</span>
                    <span id="editor-words-${windowId}">0 words</span>
                </div>
            </div>
        `;
        
        const textarea = document.getElementById(`editor-textarea-${windowId}`);
        const filename = document.getElementById(`editor-filename-${windowId}`);
        const cursorPos = document.getElementById(`editor-cursor-${windowId}`);
        const wordCount = document.getElementById(`editor-words-${windowId}`);
        
        textarea.addEventListener('input', () => {
            const text = textarea.value;
            const lines = text.split('\n');
            const currentLine = textarea.value.substr(0, textarea.selectionStart).split('\n').length;
            const currentCol = textarea.selectionStart - textarea.value.lastIndexOf('\n', textarea.selectionStart - 1);
            cursorPos.textContent = `Ln ${currentLine}, Col ${currentCol}`;
            
            const words = text.trim() ? text.trim().split(/\s+/).length : 0;
            wordCount.textContent = `${words} word${words !== 1 ? 's' : ''}`;
        });
        
        document.getElementById(`editor-new-${windowId}`).addEventListener('click', () => {
            textarea.value = '';
            filename.textContent = 'Untitled.txt';
        });
        
        document.getElementById(`editor-save-${windowId}`).addEventListener('click', () => {
            const os = window.customOS;
            const path = `/home/customuser/Documents/${filename.textContent}`;
            if (os.writeFile(path, textarea.value)) {
                os.showNotification('File saved successfully!', 'success');
            } else {
                os.showNotification('Failed to save file', 'error');
            }
        });
        
        document.getElementById(`editor-open-${windowId}`).addEventListener('click', () => {
            os.showNotification('Use File Manager to open files', 'info');
        });
    }
};

// Calculator Application
const CalculatorApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="calculator-app">
                <div class="calc-display" id="calc-display-${windowId}">0</div>
                <div class="calc-buttons">
                    <button class="calc-btn calc-op" data-val="C">C</button>
                    <button class="calc-btn calc-op" data-val="±">±</button>
                    <button class="calc-btn calc-op" data-val="%">%</button>
                    <button class="calc-btn calc-op" data-val="/">÷</button>
                    <button class="calc-btn" data-val="7">7</button>
                    <button class="calc-btn" data-val="8">8</button>
                    <button class="calc-btn" data-val="9">9</button>
                    <button class="calc-btn calc-op" data-val="*">×</button>
                    <button class="calc-btn" data-val="4">4</button>
                    <button class="calc-btn" data-val="5">5</button>
                    <button class="calc-btn" data-val="6">6</button>
                    <button class="calc-btn calc-op" data-val="-">−</button>
                    <button class="calc-btn" data-val="1">1</button>
                    <button class="calc-btn" data-val="2">2</button>
                    <button class="calc-btn" data-val="3">3</button>
                    <button class="calc-btn calc-op" data-val="+">+</button>
                    <button class="calc-btn" data-val="0" style="grid-column: span 2;">0</button>
                    <button class="calc-btn" data-val=".">.</button>
                    <button class="calc-btn calc-eq" data-val="=">=</button>
                </div>
            </div>
        `;
        
        let display = document.getElementById(`calc-display-${windowId}`);
        let currentValue = '0';
        let previousValue = null;
        let operation = null;
        let waitingForOperand = false;
        
        const updateDisplay = () => {
            display.textContent = currentValue;
        };
        
        const handleNumber = (num) => {
            if (waitingForOperand) {
                currentValue = num;
                waitingForOperand = false;
            } else {
                currentValue = currentValue === '0' ? num : currentValue + num;
            }
            updateDisplay();
        };
        
        const handleOperator = (op) => {
            const inputValue = parseFloat(currentValue);
            
            if (previousValue === null) {
                previousValue = inputValue;
            } else if (operation) {
                const result = calculate(previousValue, inputValue, operation);
                previousValue = result;
                currentValue = String(result);
                updateDisplay();
            }
            
            waitingForOperand = true;
            operation = op;
        };
        
        const calculate = (prev, current, op) => {
            switch(op) {
                case '+': return prev + current;
                case '-': return prev - current;
                case '*': return prev * current;
                case '/': return current !== 0 ? prev / current : 0;
                default: return current;
            }
        };
        
        content.querySelectorAll('.calc-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const val = btn.dataset.val;
                
                if (val >= '0' && val <= '9') {
                    handleNumber(val);
                } else if (val === '.') {
                    if (!currentValue.includes('.')) {
                        currentValue += '.';
                        updateDisplay();
                    }
                } else if (val === '=') {
                    if (operation && previousValue !== null) {
                        const result = calculate(previousValue, parseFloat(currentValue), operation);
                        currentValue = String(result);
                        previousValue = null;
                        operation = null;
                        waitingForOperand = true;
                        updateDisplay();
                    }
                } else if (val === 'C') {
                    currentValue = '0';
                    previousValue = null;
                    operation = null;
                    waitingForOperand = false;
                    updateDisplay();
                } else if (val === '±') {
                    currentValue = String(-parseFloat(currentValue));
                    updateDisplay();
                } else if (val === '%') {
                    currentValue = String(parseFloat(currentValue) / 100);
                    updateDisplay();
                } else {
                    handleOperator(val);
                }
            });
        });
    }
};

// Settings Application
const SettingsApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="settings-app">
                <div class="settings-sidebar">
                    <div class="settings-item active" data-section="system"><i class="fas fa-desktop"></i> System</div>
                    <div class="settings-item" data-section="display"><i class="fas fa-monitor"></i> Display</div>
                    <div class="settings-item" data-section="network"><i class="fas fa-wifi"></i> Network</div>
                    <div class="settings-item" data-section="users"><i class="fas fa-users"></i> Users</div>
                    <div class="settings-item" data-section="about"><i class="fas fa-info-circle"></i> About</div>
                </div>
                <div class="settings-content" id="settings-panel-${windowId}">
                    <div class="settings-section" id="settings-system-${windowId}">
                        <h2><i class="fas fa-desktop"></i> System Settings</h2>
                        <div class="setting-group">
                            <label>Hostname</label>
                            <input type="text" value="customos" class="setting-input">
                        </div>
                        <div class="setting-group">
                            <label>Language</label>
                            <select class="setting-input">
                                <option>English</option>
                                <option selected>Indonesian</option>
                                <option>Spanish</option>
                                <option>French</option>
                            </select>
                        </div>
                        <div class="setting-group">
                            <label>Timezone</label>
                            <select class="setting-input">
                                <option>UTC</option>
                                <option selected>Asia/Jakarta</option>
                                <option>America/New_York</option>
                                <option>Europe/London</option>
                            </select>
                        </div>
                        <button class="btn-primary" id="settings-apply-${windowId}">Apply Changes</button>
                    </div>
                </div>
            </div>
        `;
        
        content.querySelectorAll('.settings-item').forEach(item => {
            item.addEventListener('click', () => {
                content.querySelectorAll('.settings-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                
                const section = item.dataset.section;
                const panel = document.getElementById(`settings-panel-${windowId}`);
                
                if (section === 'about') {
                    panel.innerHTML = `
                        <h2><i class="fas fa-info-circle"></i> About CustomOS</h2>
                        <div class="about-info">
                            <p><strong>OS Name:</strong> CustomOS</p>
                            <p><strong>Distribution:</strong> Debian GNU/Linux 12 (bookworm)</p>
                            <p><strong>Kernel:</strong> 4.19.91-c8dfc93.al7.x86_64</p>
                            <p><strong>Architecture:</strong> x86_64</p>
                            <p><strong>User:</strong> customuser</p>
                            <p><strong>Version:</strong> 1.0</p>
                        </div>
                    `;
                }
            });
        });
        
        document.getElementById(`settings-apply-${windowId}`).addEventListener('click', () => {
            window.customOS.showNotification('Settings applied successfully!', 'success');
        });
    }
};

// System Monitor Application
const MonitorApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="monitor-app">
                <div class="monitor-tabs">
                    <button class="monitor-tab active" data-tab="cpu">CPU</button>
                    <button class="monitor-tab" data-tab="memory">Memory</button>
                    <button class="monitor-tab" data-tab="disk">Disk</button>
                    <button class="monitor-tab" data-tab="network">Network</button>
                </div>
                <div class="monitor-content" id="monitor-display-${windowId}">
                    <div class="monitor-stat">
                        <h3>CPU Usage</h3>
                        <div class="progress-bar">
                            <div class="progress-fill" id="cpu-progress-${windowId}" style="width: 0%"></div>
                        </div>
                        <p id="cpu-text-${windowId}">0%</p>
                    </div>
                    <div class="monitor-stat">
                        <h3>Memory Usage</h3>
                        <div class="progress-bar">
                            <div class="progress-fill" id="mem-progress-${windowId}" style="width: 0%"></div>
                        </div>
                        <p id="mem-text-${windowId}">0 / 0 GB</p>
                    </div>
                    <div class="process-list" id="process-list-${windowId}">
                        <h3>Processes</h3>
                        <table>
                            <thead><tr><th>PID</th><th>Name</th><th>CPU</th><th>Memory</th></tr></thead>
                            <tbody>
                                <tr><td>1</td><td>systemd</td><td>0.1%</td><td>12 MB</td></tr>
                                <tr><td>245</td><td>bash</td><td>0.0%</td><td>8 MB</td></tr>
                                <tr><td>892</td><td>CustomOS UI</td><td>2.3%</td><td>45 MB</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        
        // Simulate real-time updates
        setInterval(() => {
            const cpuUsage = Math.floor(Math.random() * 30) + 10;
            const memUsage = Math.floor(Math.random() * 20) + 40;
            
            const cpuProgress = document.getElementById(`cpu-progress-${windowId}`);
            const cpuText = document.getElementById(`cpu-text-${windowId}`);
            const memProgress = document.getElementById(`mem-progress-${windowId}`);
            const memText = document.getElementById(`mem-text-${windowId}`);
            
            if (cpuProgress) {
                cpuProgress.style.width = `${cpuUsage}%`;
                cpuText.textContent = `${cpuUsage}%`;
            }
            
            if (memProgress) {
                memProgress.style.width = `${memUsage}%`;
                memText.textContent = `${memUsage} / 100 GB`;
            }
        }, 2000);
    }
};

// About Application
const AboutApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="about-app">
                <div style="text-align:center;padding:20px;">
                    <i class="fas fa-penguin" style="font-size:80px;color:#4299e1;margin-bottom:20px;"></i>
                    <h1>CustomOS</h1>
                    <p style="color:#a0aec0;margin-bottom:30px;">Debian GNU/Linux 12 (bookworm)</p>
                    
                    <div class="about-details" style="text-align:left;background:rgba(0,0,0,0.2);padding:20px;border-radius:8px;">
                        <p><strong><i class="fas fa-tasks"></i> Distribution:</strong> Debian GNU/Linux 12 (bookworm)</p>
                        <p><strong><i class="fas fa-microchip"></i> Kernel:</strong> 4.19.91-c8dfc93.al7.x86_64</p>
                        <p><strong><i class="fas fa-server"></i> Architecture:</strong> x86_64</p>
                        <p><strong><i class="fas fa-user"></i> User:</strong> customuser</p>
                        <p><strong><i class="fas fa-tag"></i> Version:</strong> 1.0</p>
                        <p><strong><i class="fas fa-calendar"></i> Build Date:</strong> ${new Date().toLocaleDateString()}</p>
                    </div>
                    
                    <div style="margin-top:30px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.1);">
                        <p style="color:#a0aec0;font-size:14px;">
                            CustomOS adalah sistem operasi kustom berbasis Debian dengan antarmuka modern.<br>
                            Dibangun untuk performa optimal dan kemudahan penggunaan.
                        </p>
                    </div>
                </div>
            </div>
        `;
    }
};

console.log('CustomOS Applications loaded!');

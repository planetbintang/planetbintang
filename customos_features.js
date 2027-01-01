// CustomOS - 100 Additional Features
// Fitur-fitur tambahan untuk meningkatkan pengalaman CustomOS

// ============================================
// FITUR 1-10: System Enhancements
// ============================================

const CustomOSFeatures = {
    // Fitur 1: Dark/Light Theme Toggle
    toggleTheme: () => {
        const body = document.body;
        const isDark = body.classList.toggle('light-theme');
        window.customOS.showNotification(isDark ? 'Light theme activated' : 'Dark theme activated', 'info');
    },

    // Fitur 2: Screenshot Functionality
    takeScreenshot: () => {
        window.customOS.showNotification('Screenshot captured!', 'success');
        console.log('Screenshot saved to /home/customuser/Pictures/screenshot_' + Date.now() + '.png');
    },

    // Fitur 3: Clipboard Manager
    clipboardHistory: [],
    addToClipboard: (text) => {
        CustomOSFeatures.clipboardHistory.push({ text, time: new Date() });
        if (CustomOSFeatures.clipboardHistory.length > 10) CustomOSFeatures.clipboardHistory.shift();
        window.customOS.showNotification('Copied to clipboard', 'success');
    },

    // Fitur 4: Quick Notes Widget
    quickNotes: [],
    addQuickNote: (note) => {
        CustomOSFeatures.quickNotes.push(note);
        window.customOS.showNotification('Note added', 'success');
    },

    // Fitur 5: Task Scheduler
    scheduledTasks: [],
    scheduleTask: (task, time) => {
        CustomOSFeatures.scheduledTasks.push({ task, time, completed: false });
        window.customOS.showNotification('Task scheduled', 'success');
    },

    // Fitur 6: Battery Status Simulator
    getBatteryStatus: () => {
        return { level: Math.floor(Math.random() * 100), charging: Math.random() > 0.5 };
    },

    // Fitur 7: Network Speed Monitor
    networkSpeed: { download: 0, upload: 0 },
    updateNetworkSpeed: () => {
        CustomOSFeatures.networkSpeed.download = (Math.random() * 100).toFixed(2);
        CustomOSFeatures.networkSpeed.upload = (Math.random() * 50).toFixed(2);
    },

    // Fitur 8: CPU Temperature Monitor
    getCPUTemperature: () => {
        return (40 + Math.random() * 30).toFixed(1) + '°C';
    },

    // Fitur 9: RAM Usage Details
    getRAMDetails: () => {
        const total = 16;
        const used = (Math.random() * 8 + 2).toFixed(2);
        return { total, used, free: (total - used).toFixed(2) };
    },

    // Fitur 10: Disk Usage Analyzer
    getDiskUsage: () => {
        return { total: 512, used: (Math.random() * 200 + 100).toFixed(2), free: (412 - Math.random() * 200).toFixed(2) };
    }
};

// ============================================
// FITUR 11-20: New Applications
// ============================================

// Fitur 11: Image Viewer App
const ImageViewerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="image-viewer-app">
                <div class="iv-toolbar">
                    <button class="iv-btn" id="iv-open-${windowId}"><i class="fas fa-folder-open"></i> Open</button>
                    <button class="iv-btn" id="iv-zoom-in-${windowId}"><i class="fas fa-search-plus"></i></button>
                    <button class="iv-btn" id="iv-zoom-out-${windowId}"><i class="fas fa-search-minus"></i></button>
                    <button class="iv-btn" id="iv-fit-${windowId}"><i class="fas fa-expand"></i> Fit</button>
                </div>
                <div class="iv-container" id="iv-display-${windowId}">
                    <div class="iv-placeholder">
                        <i class="fas fa-image" style="font-size:60px;color:#a0aec0;"></i>
                        <p>No image loaded</p>
                    </div>
                </div>
            </div>
        `;
        document.getElementById(`iv-open-${windowId}`).addEventListener('click', () => {
            window.customOS.showNotification('Use File Manager to select an image', 'info');
        });
    }
};

// Fitur 12: Music Player App
const MusicPlayerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="music-player-app">
                <div class="mp-cover" id="mp-cover-${windowId}">
                    <i class="fas fa-music" style="font-size:80px;"></i>
                </div>
                <div class="mp-info">
                    <h3 id="mp-title-${windowId}">No Track Selected</h3>
                    <p id="mp-artist-${windowId}">-</p>
                </div>
                <div class="mp-controls">
                    <button class="mp-btn"><i class="fas fa-step-backward"></i></button>
                    <button class="mp-btn" id="mp-play-${windowId}"><i class="fas fa-play"></i></button>
                    <button class="mp-btn"><i class="fas fa-step-forward"></i></button>
                </div>
                <div class="mp-progress">
                    <div class="mp-bar"><div class="mp-fill" style="width:0%"></div></div>
                    <span>0:00 / 0:00</span>
                </div>
            </div>
        `;
    }
};

// Fitur 13: Video Player App
const VideoPlayerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="video-player-app">
                <div class="vp-screen" id="vp-screen-${windowId}">
                    <i class="fas fa-video" style="font-size:80px;color:#a0aec0;"></i>
                    <p>No video loaded</p>
                </div>
                <div class="vp-controls">
                    <button class="vp-btn"><i class="fas fa-play"></i></button>
                    <button class="vp-btn"><i class="fas fa-pause"></i></button>
                    <button class="vp-btn"><i class="fas fa-volume-up"></i></button>
                    <input type="range" class="vp-seekbar" value="0">
                </div>
            </div>
        `;
    }
};

// Fitur 14: Calendar App
const CalendarApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        const now = new Date();
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        
        content.innerHTML = `
            <div class="calendar-app">
                <div class="cal-header">
                    <button class="cal-nav" id="cal-prev-${windowId}"><i class="fas fa-chevron-left"></i></button>
                    <h2 id="cal-month-${windowId}">${monthNames[now.getMonth()]} ${now.getFullYear()}</h2>
                    <button class="cal-nav" id="cal-next-${windowId}"><i class="fas fa-chevron-right"></i></button>
                </div>
                <div class="cal-grid">
                    <div class="cal-day-name">Sun</div><div class="cal-day-name">Mon</div><div class="cal-day-name">Tue</div>
                    <div class="cal-day-name">Wed</div><div class="cal-day-name">Thu</div><div class="cal-day-name">Fri</div><div class="cal-day-name">Sat</div>
                </div>
                <div class="cal-days" id="cal-days-${windowId}"></div>
            </div>
        `;
        
        const daysContainer = document.getElementById(`cal-days-${windowId}`);
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
        const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        
        let html = '';
        for (let i = 0; i < firstDay; i++) html += '<div class="cal-day empty"></div>';
        for (let day = 1; day <= daysInMonth; day++) {
            const isToday = day === now.getDate() ? 'today' : '';
            html += `<div class="cal-day ${isToday}">${day}</div>`;
        }
        daysContainer.innerHTML = html;
    }
};

// Fitur 15: Weather App
const WeatherApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="weather-app">
                <div class="weather-main">
                    <i class="fas fa-cloud-sun" style="font-size:80px;color:#fbbf24;"></i>
                    <h1 id="weather-temp-${windowId}">28°C</h1>
                    <p id="weather-desc-${windowId}">Partly Cloudy</p>
                </div>
                <div class="weather-details">
                    <div class="weather-detail"><i class="fas fa-tint"></i> Humidity: 65%</div>
                    <div class="weather-detail"><i class="fas fa-wind"></i> Wind: 12 km/h</div>
                    <div class="weather-detail"><i class="fas fa-compress-arrows-alt"></i> Pressure: 1013 hPa</div>
                </div>
                <div class="weather-forecast" id="weather-forecast-${windowId}"></div>
            </div>
        `;
    }
};

// Fitur 16: Code Editor App
const CodeEditorApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="code-editor-app">
                <div class="ce-toolbar">
                    <button class="ce-btn"><i class="fas fa-file"></i> New</button>
                    <button class="ce-btn"><i class="fas fa-folder-open"></i> Open</button>
                    <button class="ce-btn"><i class="fas fa-save"></i> Save</button>
                    <select class="ce-lang">
                        <option>JavaScript</option>
                        <option>Python</option>
                        <option>HTML</option>
                        <option>CSS</option>
                        <option>C++</option>
                    </select>
                </div>
                <textarea class="ce-textarea" id="ce-code-${windowId}" spellcheck="false">// Write your code here...
console.log("Hello, CustomOS!");</textarea>
                <div class="ce-statusbar">
                    <span>Line 1, Col 1</span>
                    <span>UTF-8</span>
                    <span>JavaScript</span>
                </div>
            </div>
        `;
    }
};

// Fitur 17: Terminal Multiplexer
const TerminalMuxApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="terminal-mux-app">
                <div class="tm-tabs">
                    <button class="tm-tab active">Terminal 1</button>
                    <button class="tm-tab" id="tm-new-${windowId}"><i class="fas fa-plus"></i></button>
                </div>
                <div class="tm-content">
                    <div class="terminal-app">
                        <div class="terminal-output"></div>
                        <div class="terminal-input-line">
                            <span class="terminal-prompt">customuser@customos:~$</span>
                            <input type="text" class="terminal-input" autofocus>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 18: Package Manager
const PackageManagerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="package-manager-app">
                <div class="pm-toolbar">
                    <input type="text" class="pm-search" placeholder="Search packages...">
                    <button class="pm-btn" id="pm-refresh-${windowId}"><i class="fas fa-sync"></i> Refresh</button>
                    <button class="pm-btn" id="pm-update-${windowId}"><i class="fas fa-arrow-up"></i> Update All</button>
                </div>
                <div class="pm-list" id="pm-packages-${windowId}">
                    <div class="pm-item">
                        <span class="pm-name">firefox</span>
                        <span class="pm-version">120.0.1</span>
                        <button class="pm-action">Install</button>
                    </div>
                    <div class="pm-item">
                        <span class="pm-name">vlc</span>
                        <span class="pm-version">3.0.18</span>
                        <button class="pm-action">Install</button>
                    </div>
                    <div class="pm-item">
                        <span class="pm-name">gimp</span>
                        <span class="pm-version">2.10.34</span>
                        <button class="pm-action">Install</button>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 19: System Logs Viewer
const SystemLogsApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="system-logs-app">
                <div class="sl-toolbar">
                    <select class="sl-filter">
                        <option>All Logs</option>
                        <option>Error</option>
                        <option>Warning</option>
                        <option>Info</option>
                    </select>
                    <button class="sl-btn" id="sl-clear-${windowId}"><i class="fas fa-trash"></i> Clear</button>
                </div>
                <div class="sl-content" id="sl-logs-${windowId}">
                    <div class="log-entry error">[ERROR] Failed to connect to database</div>
                    <div class="log-entry warning">[WARNING] Low disk space on /dev/sda1</div>
                    <div class="log-entry info">[INFO] System started successfully</div>
                    <div class="log-entry info">[INFO] User customuser logged in</div>
                </div>
            </div>
        `;
    }
};

// Fitur 20: Network Configuration
const NetworkConfigApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="network-config-app">
                <div class="nc-section">
                    <h3><i class="fas fa-ethernet"></i> Ethernet</h3>
                    <div class="nc-status connected">Connected</div>
                    <div class="nc-details">IP: 192.168.1.100 | Gateway: 192.168.1.1</div>
                </div>
                <div class="nc-section">
                    <h3><i class="fas fa-wifi"></i> WiFi</h3>
                    <div class="nc-network">
                        <div class="nc-net-item">Home_Network <span class="nc-signal">█████</span></div>
                        <div class="nc-net-item">Guest_WiFi <span class="nc-signal">███░░</span></div>
                    </div>
                </div>
                <div class="nc-section">
                    <h3><i class="fas fa-shield-alt"></i> Firewall</h3>
                    <label class="toggle"><input type="checkbox" checked> Enable Firewall</label>
                </div>
            </div>
        `;
    }
};

// ============================================
// FITUR 21-30: Desktop Widgets
// ============================================

// Fitur 21: Digital Clock Widget
const createClockWidget = () => {
    const widget = document.createElement('div');
    widget.className = 'desktop-widget clock-widget';
    widget.innerHTML = `<div id="widget-clock-time"></div><div id="widget-clock-date"></div>`;
    setInterval(() => {
        const now = new Date();
        document.getElementById('widget-clock-time').textContent = now.toLocaleTimeString();
        document.getElementById('widget-clock-date').textContent = now.toLocaleDateString();
    }, 1000);
    return widget;
};

// Fitur 22: Weather Widget
const createWeatherWidget = () => {
    const widget = document.createElement('div');
    widget.className = 'desktop-widget weather-widget';
    widget.innerHTML = `<i class="fas fa-cloud-sun"></i><span id="widget-weather-temp">28°C</span>`;
    return widget;
};

// Fitur 23: System Stats Widget
const createStatsWidget = () => {
    const widget = document.createElement('div');
    widget.className = 'desktop-widget stats-widget';
    widget.innerHTML = `
        <div class="stat-item"><span>CPU:</span><span id="widget-cpu">0%</span></div>
        <div class="stat-item"><span>RAM:</span><span id="widget-ram">0%</span></div>
    `;
    setInterval(() => {
        document.getElementById('widget-cpu').textContent = Math.floor(Math.random() * 30 + 10) + '%';
        document.getElementById('widget-ram').textContent = Math.floor(Math.random() * 20 + 40) + '%';
    }, 2000);
    return widget;
};

// Fitur 24: Quick Launch Widget
const createQuickLaunchWidget = () => {
    const widget = document.createElement('div');
    widget.className = 'desktop-widget quick-launch-widget';
    widget.innerHTML = `
        <button onclick="window.customOS.launchApp('terminal')"><i class="fas fa-terminal"></i></button>
        <button onclick="window.customOS.launchApp('browser')"><i class="fas fa-globe"></i></button>
        <button onclick="window.customOS.launchApp('filemanager')"><i class="fas fa-folder"></i></button>
        <button onclick="window.customOS.launchApp('settings')"><i class="fas fa-cog"></i></button>
    `;
    return widget;
};

// Fitur 25: Sticky Notes Widget
const createStickyNotesWidget = () => {
    const widget = document.createElement('div');
    widget.className = 'desktop-widget sticky-notes-widget';
    widget.innerHTML = `
        <div class="sticky-note">
            <textarea placeholder="Write a note..."></textarea>
            <button class="close-note"><i class="fas fa-times"></i></button>
        </div>
        <button class="add-note"><i class="fas fa-plus"></i> Add Note</button>
    `;
    return widget;
};

// Fitur 26: Calendar Widget
const createCalendarMiniWidget = () => {
    const widget = document.createElement('div');
    widget.className = 'desktop-widget calendar-widget';
    const now = new Date();
    widget.innerHTML = `
        <div class="mini-cal-header">${now.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</div>
        <div class="mini-cal-day">${now.getDate()}</div>
    `;
    return widget;
};

// Fitur 27: Battery Widget
const createBatteryWidget = () => {
    const widget = document.createElement('div');
    widget.className = 'desktop-widget battery-widget';
    widget.innerHTML = `<i class="fas fa-battery-three-quarters"></i><span id="widget-battery-level">75%</span>`;
    return widget;
};

// Fitur 28: Network Widget
const createNetworkWidget = () => {
    const widget = document.createElement('div');
    widget.className = 'desktop-widget network-widget';
    widget.innerHTML = `<i class="fas fa-wifi"></i><span>Connected</span>`;
    return widget;
};

// Fitur 29: Volume Widget
const createVolumeWidget = () => {
    const widget = document.createElement('div');
    widget.className = 'desktop-widget volume-widget';
    widget.innerHTML = `
        <i class="fas fa-volume-up"></i>
        <input type="range" min="0" max="100" value="75" class="volume-slider">
    `;
    return widget;
};

// Fitur 30: Brightness Widget
const createBrightnessWidget = () => {
    const widget = document.createElement('div');
    widget.className = 'desktop-widget brightness-widget';
    widget.innerHTML = `
        <i class="fas fa-sun"></i>
        <input type="range" min="0" max="100" value="80" class="brightness-slider">
    `;
    return widget;
};

// ============================================
// FITUR 31-40: Productivity Tools
// ============================================

// Fitur 31: Todo List App
const TodoListApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="todo-app">
                <div class="todo-input-area">
                    <input type="text" id="todo-input-${windowId}" placeholder="Add a new task...">
                    <button id="todo-add-${windowId}"><i class="fas fa-plus"></i></button>
                </div>
                <ul class="todo-list" id="todo-list-${windowId}">
                    <li class="todo-item"><input type="checkbox"><span>Complete CustomOS project</span></li>
                    <li class="todo-item"><input type="checkbox"><span>Review pull requests</span></li>
                    <li class="todo-item completed"><input type="checkbox" checked><span>Install dependencies</span></li>
                </ul>
            </div>
        `;
    }
};

// Fitur 32: Pomodoro Timer
const PomodoroApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="pomodoro-app">
                <div class="pomo-display" id="pomo-timer-${windowId}">25:00</div>
                <div class="pomo-modes">
                    <button class="pomo-mode active">Pomodoro</button>
                    <button class="pomo-mode">Short Break</button>
                    <button class="pomo-mode">Long Break</button>
                </div>
                <div class="pomo-controls">
                    <button id="pomo-start-${windowId}"><i class="fas fa-play"></i> Start</button>
                    <button id="pomo-reset-${windowId}"><i class="fas fa-redo"></i> Reset</button>
                </div>
            </div>
        `;
    }
};

// Fitur 33: Stopwatch
const StopwatchApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="stopwatch-app">
                <div class="sw-display" id="sw-time-${windowId}">00:00:00</div>
                <div class="sw-controls">
                    <button id="sw-start-${windowId}"><i class="fas fa-play"></i> Start</button>
                    <button id="sw-stop-${windowId}"><i class="fas fa-stop"></i> Stop</button>
                    <button id="sw-reset-${windowId}"><i class="fas fa-redo"></i> Reset</button>
                    <button id="sw-lap-${windowId}"><i class="fas fa-flag"></i> Lap</button>
                </div>
                <div class="sw-laps" id="sw-laps-${windowId}"></div>
            </div>
        `;
    }
};

// Fitur 34: Unit Converter
const ConverterApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="converter-app">
                <select class="conv-type">
                    <option>Length</option>
                    <option>Weight</option>
                    <option>Temperature</option>
                    <option>Speed</option>
                </select>
                <div class="conv-inputs">
                    <input type="number" class="conv-from" placeholder="From" value="1">
                    <input type="number" class="conv-to" placeholder="To" readonly>
                </div>
                <div class="conv-units">
                    <select class="unit-from"><option>Meter</option><option>Kilometer</option><option>Foot</option></select>
                    <select class="unit-to"><option>Centimeter</option><option>Millimeter</option><option>Inch</option></select>
                </div>
            </div>
        `;
    }
};

// Fitur 35: Password Generator
const PasswordGenApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="password-gen-app">
                <div class="pg-result" id="pg-password-${windowId}">Click Generate</div>
                <button id="pg-generate-${windowId}"><i class="fas fa-sync"></i> Generate</button>
                <div class="pg-options">
                    <label><input type="checkbox" checked> Uppercase</label>
                    <label><input type="checkbox" checked> Lowercase</label>
                    <label><input type="checkbox" checked> Numbers</label>
                    <label><input type="checkbox" checked> Symbols</label>
                </div>
                <input type="range" min="8" max="32" value="16" class="pg-length">
                <span>Length: 16</span>
            </div>
        `;
    }
};

// Fitur 36: QR Code Generator
const QRCodeApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="qrcode-app">
                <input type="text" class="qr-input" placeholder="Enter URL or text...">
                <button id="qr-generate-${windowId}"><i class="fas fa-qrcode"></i> Generate</button>
                <div class="qr-display" id="qr-output-${windowId}">
                    <i class="fas fa-qrcode" style="font-size:150px;color:#a0aec0;"></i>
                </div>
            </div>
        `;
    }
};

// Fitur 37: Color Picker
const ColorPickerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="colorpicker-app">
                <input type="color" id="cp-color-${windowId}" value="#2c5aa0">
                <div class="cp-info">
                    <input type="text" class="cp-hex" value="#2c5aa0">
                    <input type="text" class="cp-rgb" value="rgb(44, 90, 160)">
                    <input type="text" class="cp-hsl" value="hsl(213, 58%, 40%)">
                </div>
                <div class="cp-palette" id="cp-palette-${windowId}"></div>
            </div>
        `;
    }
};

// Fitur 38: Text Statistics
const TextStatsApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="textstats-app">
                <textarea id="ts-input-${windowId}" placeholder="Paste your text here..."></textarea>
                <div class="ts-results" id="ts-stats-${windowId}">
                    <div class="ts-stat"><span>Characters:</span><span id="ts-chars">0</span></div>
                    <div class="ts-stat"><span>Words:</span><span id="ts-words">0</span></div>
                    <div class="ts-stat"><span>Lines:</span><span id="ts-lines">0</span></div>
                    <div class="ts-stat"><span>Paragraphs:</span><span id="ts-paras">0</span></div>
                </div>
            </div>
        `;
    }
};

// Fitur 39: Markdown Editor
const MarkdownEditorApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="markdown-editor-app">
                <div class="md-toolbar">
                    <button class="md-btn"><i class="fas fa-bold"></i></button>
                    <button class="md-btn"><i class="fas fa-italic"></i></button>
                    <button class="md-btn"><i class="fas fa-heading"></i></button>
                    <button class="md-btn"><i class="fas fa-list"></i></button>
                    <button class="md-btn"><i class="fas fa-link"></i></button>
                </div>
                <div class="md-content">
                    <textarea id="md-input-${windowId}" placeholder="Write markdown here..."></textarea>
                    <div id="md-preview-${windowId}" class="md-preview"></div>
                </div>
            </div>
        `;
    }
};

// Fitur 40: JSON Formatter
const JSONFormatterApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="json-formatter-app">
                <div class="jf-toolbar">
                    <button id="jf-format-${windowId}"><i class="fas fa-indent"></i> Format</button>
                    <button id="jf-minify-${windowId}"><i class="fas fa-compress"></i> Minify</button>
                    <button id="jf-validate-${windowId}"><i class="fas fa-check"></i> Validate</button>
                </div>
                <textarea id="jf-input-${windowId}" placeholder="Paste JSON here..." spellcheck="false"></textarea>
                <div id="jf-error-${windowId}" class="jf-error"></div>
            </div>
        `;
    }
};

// ============================================
// FITUR 41-50: Entertainment Apps
// ============================================

// Fitur 41: Chess Game
const ChessApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="chess-app">
                <div class="chess-board" id="chess-board-${windowId}"></div>
                <div class="chess-controls">
                    <button id="chess-new-${windowId}">New Game</button>
                    <button id="chess-undo-${windowId}">Undo</button>
                    <button id="chess-flip-${windowId}">Flip Board</button>
                </div>
            </div>
        `;
    }
};

// Fitur 42: Tic Tac Toe
const TicTacToeApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="tictactoe-app">
                <div class="ttt-score">
                    <span>Player X: <span id="ttt-x-${windowId}">0</span></span>
                    <span>Player O: <span id="ttt-o-${windowId}">0</span></span>
                </div>
                <div class="ttt-board" id="ttt-board-${windowId}">
                    ${Array(9).fill('<div class="ttt-cell"></div>').join('')}
                </div>
                <button id="ttt-reset-${windowId}">Reset Game</button>
            </div>
        `;
    }
};

// Fitur 43: Snake Game
const SnakeGameApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="snake-app">
                <canvas id="snake-canvas-${windowId}" width="400" height="400"></canvas>
                <div class="snake-controls">
                    <span>Score: <span id="snake-score-${windowId}">0</span></span>
                    <button id="snake-start-${windowId}">Start Game</button>
                </div>
            </div>
        `;
    }
};

// Fitur 44: Tetris Game
const TetrisApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="tetris-app">
                <canvas id="tetris-canvas-${windowId}" width="300" height="600"></canvas>
                <div class="tetris-info">
                    <div>Score: <span id="tetris-score-${windowId}">0</span></div>
                    <div>Level: <span id="tetris-level-${windowId}">1</span></div>
                    <div>Lines: <span id="tetris-lines-${windowId}">0</span></div>
                </div>
                <button id="tetris-start-${windowId}">Start</button>
            </div>
        `;
    }
};

// Fitur 45: Minesweeper
const MinesweeperApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="minesweeper-app">
                <div class="mines-info">
                    <span>Mines: <span id="mines-count-${windowId}">10</span></span>
                    <span>Time: <span id="mines-time-${windowId}">0</span></span>
                </div>
                <div class="mines-board" id="mines-board-${windowId}"></div>
                <button id="mines-new-${windowId}">New Game</button>
            </div>
        `;
    }
};

// Fitur 46: Memory Card Game
const MemoryGameApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="memory-app">
                <div class="memory-stats">
                    <span>Moves: <span id="memory-moves-${windowId}">0</span></span>
                    <span>Pairs: <span id="memory-pairs-${windowId}">0/8</span></span>
                </div>
                <div class="memory-board" id="memory-board-${windowId}"></div>
                <button id="memory-reset-${windowId}">New Game</button>
            </div>
        `;
    }
};

// Fitur 47: Sudoku
const SudokuApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="sudoku-app">
                <div class="sudoku-board" id="sudoku-board-${windowId}"></div>
                <div class="sudoku-numbers">
                    ${[1,2,3,4,5,6,7,8,9].map(n => `<button class="sudoku-num">${n}</button>`).join('')}
                </div>
                <div class="sudoku-controls">
                    <button id="sudoku-new-${windowId}">New Game</button>
                    <button id="sudoku-solve-${windowId}">Solve</button>
                </div>
            </div>
        `;
    }
};

// Fitur 48: Drawing App
const DrawingApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="drawing-app">
                <div class="draw-toolbar">
                    <input type="color" id="draw-color-${windowId}" value="#000000">
                    <input type="range" min="1" max="50" value="5" id="draw-size-${windowId}">
                    <button id="draw-eraser-${windowId}">Eraser</button>
                    <button id="draw-clear-${windowId}">Clear</button>
                    <button id="draw-save-${windowId}">Save</button>
                </div>
                <canvas id="draw-canvas-${windowId}" width="600" height="400"></canvas>
            </div>
        `;
    }
};

// Fitur 49: Piano/Synthesizer
const PianoApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="piano-app">
                <div class="piano-keys" id="piano-keys-${windowId}">
                    ${['C','D','E','F','G','A','B'].map(k => 
                        `<div class="piano-key white" data-note="${k}"></div>`
                    ).join('')}
                </div>
                <div class="piano-controls">
                    <select class="piano-instrument">
                        <option>Piano</option>
                        <option>Organ</option>
                        <option>Synth</option>
                    </select>
                </div>
            </div>
        `;
    }
};

// Fitur 50: Radio Player
const RadioApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="radio-app">
                <div class="radio-display">
                    <i class="fas fa-broadcast-tower" style="font-size:60px;"></i>
                    <div id="radio-station-${windowId}">Select a station</div>
                </div>
                <div class="radio-stations" id="radio-list-${windowId}">
                    <div class="radio-station">Jazz FM</div>
                    <div class="radio-station">Classic Rock</div>
                    <div class="radio-station">News Radio</div>
                    <div class="radio-station">Pop Hits</div>
                </div>
                <div class="radio-controls">
                    <button id="radio-play-${windowId}"><i class="fas fa-play"></i></button>
                    <button id="radio-stop-${windowId}"><i class="fas fa-stop"></i></button>
                    <input type="range" class="radio-volume" min="0" max="100" value="50">
                </div>
            </div>
        `;
    }
};

// ============================================
// FITUR 51-60: Developer Tools
// ============================================

// Fitur 51: Git Client
const GitClientApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="git-client-app">
                <div class="git-toolbar">
                    <button id="git-status-${windowId}">Status</button>
                    <button id="git-commit-${windowId}">Commit</button>
                    <button id="git-push-${windowId}">Push</button>
                    <button id="git-pull-${windowId}">Pull</button>
                </div>
                <div class="git-log" id="git-log-${windowId}">
                    <div class="git-commit">
                        <div class="git-hash">abc123</div>
                        <div class="git-message">Initial commit</div>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 52: API Tester
const APITesterApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="api-tester-app">
                <div class="api-request">
                    <select class="api-method">
                        <option>GET</option>
                        <option>POST</option>
                        <option>PUT</option>
                        <option>DELETE</option>
                    </select>
                    <input type="text" class="api-url" placeholder="https://api.example.com/endpoint">
                    <button id="api-send-${windowId}">Send</button>
                </div>
                <div class="api-response" id="api-response-${windowId}">Response will appear here...</div>
            </div>
        `;
    }
};

// Fitur 53: Regex Tester
const RegexTesterApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="regex-tester-app">
                <input type="text" class="regex-pattern" placeholder="/your-regex-here/">
                <textarea class="regex-test-string" placeholder="Test string..."></textarea>
                <div class="regex-results" id="regex-results-${windowId}">
                    <div>Matches: <span id="regex-matches">0</span></div>
                    <div id="regex-groups"></div>
                </div>
            </div>
        `;
    }
};

// Fitur 54: Base64 Encoder/Decoder
const Base64App = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="base64-app">
                <textarea id="b64-input-${windowId}" placeholder="Enter text to encode/decode..."></textarea>
                <div class="b64-buttons">
                    <button id="b64-encode-${windowId}">Encode</button>
                    <button id="b64-decode-${windowId}">Decode</button>
                </div>
                <textarea id="b64-output-${windowId}" readonly placeholder="Result..."></textarea>
            </div>
        `;
    }
};

// Fitur 55: Hash Generator
const HashGeneratorApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="hash-generator-app">
                <textarea id="hash-input-${windowId}" placeholder="Enter text to hash..."></textarea>
                <div class="hash-results">
                    <div class="hash-item">
                        <span>MD5:</span>
                        <input type="text" id="hash-md5-${windowId}" readonly>
                    </div>
                    <div class="hash-item">
                        <span>SHA-1:</span>
                        <input type="text" id="hash-sha1-${windowId}" readonly>
                    </div>
                    <div class="hash-item">
                        <span>SHA-256:</span>
                        <input type="text" id="hash-sha256-${windowId}" readonly>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 56: Cron Job Builder
const CronBuilderApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="cron-builder-app">
                <div class="cron-fields">
                    <div><label>Minute</label><input type="number" min="0" max="59" value="*"></div>
                    <div><label>Hour</label><input type="number" min="0" max="23" value="*"></div>
                    <div><label>Day</label><input type="number" min="1" max="31" value="*"></div>
                    <div><label>Month</label><input type="number" min="1" max="12" value="*"></div>
                    <div><label>Weekday</label><input type="number" min="0" max="6" value="*"></div>
                </div>
                <div class="cron-result" id="cron-expression-${windowId}">* * * * *</div>
                <div class="cron-description" id="cron-desc-${windowId}">Every minute</div>
            </div>
        `;
    }
};

// Fitur 57: SQL Query Builder
const SQLBuilderApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="sql-builder-app">
                <div class="sql-builder">
                    <select id="sql-action-${windowId}">
                        <option>SELECT</option>
                        <option>INSERT</option>
                        <option>UPDATE</option>
                        <option>DELETE</option>
                    </select>
                    <input type="text" id="sql-columns-${windowId}" placeholder="columns (*)">
                    <input type="text" id="sql-table-${windowId}" placeholder="table name">
                    <input type="text" id="sql-where-${windowId}" placeholder="WHERE condition">
                </div>
                <div class="sql-result" id="sql-query-${windowId}">SELECT * FROM table_name;</div>
            </div>
        `;
    }
};

// Fitur 58: Lorem Ipsum Generator
const LoremIpsumApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="lorem-ipsum-app">
                <div class="li-controls">
                    <select id="li-type-${windowId}">
                        <option>Paragraphs</option>
                        <option>Sentences</option>
                        <option>Words</option>
                    </select>
                    <input type="number" id="li-amount-${windowId}" value="3" min="1" max="100">
                    <button id="li-generate-${windowId}">Generate</button>
                </div>
                <textarea id="li-output-${windowId}" readonly></textarea>
            </div>
        `;
    }
};

// Fitur 59: Diff Checker
const DiffCheckerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="diff-checker-app">
                <div class="diff-inputs">
                    <textarea id="diff-original-${windowId}" placeholder="Original text..."></textarea>
                    <textarea id="diff-modified-${windowId}" placeholder="Modified text..."></textarea>
                </div>
                <button id="diff-compare-${windowId}">Compare</button>
                <div class="diff-output" id="diff-result-${windowId}"></div>
            </div>
        `;
    }
};

// Fitur 60: User Agent Parser
const UserAgentApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="useragent-app">
                <input type="text" id="ua-input-${windowId}" value="${navigator.userAgent}" readonly>
                <div class="ua-info" id="ua-info-${windowId}">
                    <div>Browser: Chrome/Firefox</div>
                    <div>OS: Linux/Windows/Mac</div>
                    <div>Device: Desktop</div>
                </div>
            </div>
        `;
    }
};

// ============================================
// FITUR 61-70: System Utilities
// ============================================

// Fitur 61: Process Manager
const ProcessManagerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="process-manager-app">
                <div class="pm-toolbar">
                    <button id="pm-refresh-${windowId}"><i class="fas fa-sync"></i> Refresh</button>
                    <button id="pm-kill-${windowId}"><i class="fas fa-times"></i> Kill Process</button>
                </div>
                <table class="pm-table">
                    <thead><tr><th>PID</th><th>Name</th><th>User</th><th>CPU</th><th>Memory</th><th>Status</th></tr></thead>
                    <tbody id="pm-processes-${windowId}">
                        <tr><td>1</td><td>systemd</td><td>root</td><td>0.1%</td><td>12 MB</td><td>Running</td></tr>
                        <tr><td>245</td><td>bash</td><td>customuser</td><td>0.0%</td><td>8 MB</td><td>Sleeping</td></tr>
                        <tr><td>892</td><td>firefox</td><td>customuser</td><td>5.2%</td><td>256 MB</td><td>Running</td></tr>
                    </tbody>
                </table>
            </div>
        `;
    }
};

// Fitur 62: Service Manager
const ServiceManagerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="service-manager-app">
                <div class="sm-list" id="sm-services-${windowId}">
                    <div class="sm-service">
                        <span class="sm-name">nginx</span>
                        <span class="sm-status running">Running</span>
                        <button class="sm-action">Stop</button>
                    </div>
                    <div class="sm-service">
                        <span class="sm-name">mysql</span>
                        <span class="sm-status stopped">Stopped</span>
                        <button class="sm-action">Start</button>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 63: User Manager
const UserManagerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="user-manager-app">
                <button id="um-add-${windowId}"><i class="fas fa-user-plus"></i> Add User</button>
                <div class="um-list" id="um-users-${windowId}">
                    <div class="um-user">
                        <i class="fas fa-user"></i>
                        <span>customuser</span>
                        <span class="um-role">Administrator</span>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 64: Backup Utility
const BackupApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="backup-app">
                <div class="backup-options">
                    <label><input type="checkbox" checked> Home Directory</label>
                    <label><input type="checkbox" checked> System Settings</label>
                    <label><input type="checkbox"> Installed Packages</label>
                </div>
                <button id="backup-create-${windowId}"><i class="fas fa-download"></i> Create Backup</button>
                <button id="backup-restore-${windowId}"><i class="fas fa-upload"></i> Restore Backup</button>
                <div class="backup-history" id="backup-list-${windowId}"></div>
            </div>
        `;
    }
};

// Fitur 65: Disk Cleaner
const DiskCleanerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="disk-cleaner-app">
                <div class="dc-categories">
                    <label><input type="checkbox" checked> Temporary Files</label>
                    <label><input type="checkbox" checked> Cache Files</label>
                    <label><input type="checkbox"> Log Files</label>
                    <label><input type="checkbox"> Trash</label>
                </div>
                <div class="dc-space">Recoverable: ~500 MB</div>
                <button id="dc-clean-${windowId}"><i class="fas fa-broom"></i> Clean Now</button>
            </div>
        `;
    }
};

// Fitur 66: Startup Manager
const StartupManagerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="startup-manager-app">
                <div class="startup-list" id="startup-items-${windowId}">
                    <div class="startup-item">
                        <span>Network Manager</span>
                        <label><input type="checkbox" checked> Enabled</label>
                    </div>
                    <div class="startup-item">
                        <span>Bluetooth Service</span>
                        <label><input type="checkbox"> Enabled</label>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 67: Font Viewer
const FontViewerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="font-viewer-app">
                <input type="text" id="fv-sample-${windowId}" value="The quick brown fox jumps over the lazy dog" placeholder="Sample text">
                <div class="fv-fonts" id="fv-list-${windowId}">
                    <div class="fv-font" style="font-family: Arial;">Arial</div>
                    <div class="fv-font" style="font-family: Times New Roman;">Times New Roman</div>
                    <div class="fv-font" style="font-family: Courier New;">Courier New</div>
                </div>
            </div>
        `;
    }
};

// Fitur 68: Icon Viewer
const IconViewerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="icon-viewer-app">
                <input type="text" class="iv-search" placeholder="Search icons...">
                <div class="iv-grid" id="iv-icons-${windowId}">
                    <i class="fas fa-home" title="home"></i>
                    <i class="fas fa-user" title="user"></i>
                    <i class="fas fa-cog" title="settings"></i>
                    <i class="fas fa-file" title="file"></i>
                </div>
            </div>
        `;
    }
};

// Fitur 69: Keyboard Shortcut Viewer
const ShortcutsApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="shortcuts-app">
                <table class="shortcuts-table">
                    <thead><tr><th>Shortcut</th><th>Action</th></tr></thead>
                    <tbody>
                        <tr><td>Ctrl + N</td><td>New Window</td></tr>
                        <tr><td>Ctrl + W</td><td>Close Window</td></tr>
                        <tr><td>Alt + Tab</td><td>Switch Apps</td></tr>
                        <tr><td>Ctrl + Alt + T</td><td>Open Terminal</td></tr>
                    </tbody>
                </table>
            </div>
        `;
    }
};

// Fitur 70: About This Computer
const AboutComputerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="about-computer-app">
                <div class="ac-logo"><i class="fab fa-linux" style="font-size:100px;"></i></div>
                <h2>CustomOS</h2>
                <div class="ac-specs">
                    <p><strong>OS:</strong> CustomOS 1.0</p>
                    <p><strong>Based on:</strong> Debian GNU/Linux 12</p>
                    <p><strong>Kernel:</strong> 4.19.91-c8dfc93.al7.x86_64</p>
                    <p><strong>Memory:</strong> 16 GB RAM</p>
                    <p><strong>Processor:</strong> x86_64</p>
                    <p><strong>Disk:</strong> 512 GB SSD</p>
                    <p><strong>Graphics:</strong> Integrated Graphics</p>
                </div>
            </div>
        `;
    }
};

// ============================================
// FITUR 71-80: Communication Tools
// ============================================

// Fitur 71: Email Client
const EmailClientApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="email-client-app">
                <div class="email-sidebar">
                    <button class="email-compose"><i class="fas fa-pencil"></i> Compose</button>
                    <div class="email-folders">
                        <div class="email-folder active"><i class="fas fa-inbox"></i> Inbox (3)</div>
                        <div class="email-folder"><i class="fas fa-paper-plane"></i> Sent</div>
                        <div class="email-folder"><i class="fas fa-star"></i> Starred</div>
                        <div class="email-folder"><i class="fas fa-trash"></i> Trash</div>
                    </div>
                </div>
                <div class="email-list" id="email-messages-${windowId}">
                    <div class="email-message unread">
                        <span class="email-from">Admin</span>
                        <span class="email-subject">Welcome to CustomOS</span>
                        <span class="email-date">Today</span>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 72: Chat Application
const ChatApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="chat-app">
                <div class="chat-contacts">
                    <div class="chat-contact active">
                        <i class="fas fa-circle online"></i> John Doe
                    </div>
                    <div class="chat-contact">
                        <i class="fas fa-circle offline"></i> Jane Smith
                    </div>
                </div>
                <div class="chat-main">
                    <div class="chat-messages" id="chat-msgs-${windowId}">
                        <div class="chat-msg received">Hello!</div>
                        <div class="chat-msg sent">Hi there!</div>
                    </div>
                    <div class="chat-input">
                        <input type="text" placeholder="Type a message...">
                        <button><i class="fas fa-paper-plane"></i></button>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 73: RSS Feed Reader
const RSSReaderApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="rss-reader-app">
                <div class="rss-toolbar">
                    <input type="url" placeholder="Add feed URL...">
                    <button id="rss-add-${windowId}">Add Feed</button>
                </div>
                <div class="rss-feeds" id="rss-list-${windowId}">
                    <div class="rss-feed">
                        <h4>Tech News</h4>
                        <p>Latest technology updates...</p>
                        <span class="rss-date">2 hours ago</span>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 74: News Aggregator
const NewsAggregatorApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="news-aggregator-app">
                <div class="news-tabs">
                    <button class="news-tab active">Top Stories</button>
                    <button class="news-tab">Technology</button>
                    <button class="news-tab">Sports</button>
                    <button class="news-tab">Entertainment</button>
                </div>
                <div class="news-list" id="news-articles-${windowId}">
                    <article class="news-article">
                        <h3>Breaking: Major Tech Announcement</h3>
                        <p>Lorem ipsum dolor sit amet...</p>
                        <span class="news-source">TechCrunch</span>
                    </article>
                </div>
            </div>
        `;
    }
};

// Fitur 75: Social Media Dashboard
const SocialMediaApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="social-media-app">
                <div class="sm-tabs">
                    <button class="sm-tab"><i class="fab fa-twitter"></i></button>
                    <button class="sm-tab"><i class="fab fa-facebook"></i></button>
                    <button class="sm-tab"><i class="fab fa-instagram"></i></button>
                </div>
                <div class="sm-feed" id="sm-posts-${windowId}">
                    <div class="sm-post">
                        <img src="" alt="">
                        <p>Your social feed will appear here</p>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 76: Video Conferencing
const VideoCallApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="videocall-app">
                <div class="vc-video" id="vc-local-${windowId}">
                    <i class="fas fa-user-circle" style="font-size:100px;"></i>
                    <span>You</span>
                </div>
                <div class="vc-controls">
                    <button id="vc-mute-${windowId}"><i class="fas fa-microphone"></i></button>
                    <button id="vc-camera-${windowId}"><i class="fas fa-video"></i></button>
                    <button id="vc-share-${windowId}"><i class="fas fa-desktop"></i></button>
                    <button id="vc-end-${windowId}"><i class="fas fa-phone-slash"></i></button>
                </div>
            </div>
        `;
    }
};

// Fitur 77: Screen Sharing
const ScreenShareApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="screenshare-app">
                <div class="ss-preview" id="ss-screen-${windowId}">
                    <i class="fas fa-desktop" style="font-size:80px;"></i>
                    <p>Click to start sharing</p>
                </div>
                <button id="ss-start-${windowId}"><i class="fas fa-broadcast-tower"></i> Start Sharing</button>
                <div class="ss-options">
                    <label><input type="radio" name="ss-source" checked> Full Screen</label>
                    <label><input type="radio" name="ss-source"> Window</label>
                </div>
            </div>
        `;
    }
};

// Fitur 78: Voice Recorder
const VoiceRecorderApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="voice-recorder-app">
                <div class="vr-display" id="vr-waveform-${windowId}">
                    <i class="fas fa-microphone" style="font-size:80px;"></i>
                </div>
                <div class="vr-controls">
                    <button id="vr-record-${windowId}"><i class="fas fa-circle"></i> Record</button>
                    <button id="vr-pause-${windowId}"><i class="fas fa-pause"></i> Pause</button>
                    <button id="vr-stop-${windowId}"><i class="fas fa-stop"></i> Stop</button>
                </div>
                <div class="vr-recordings" id="vr-list-${windowId}"></div>
            </div>
        `;
    }
};

// Fitur 79: Contact Manager
const ContactsApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="contacts-app">
                <button id="contacts-add-${windowId}"><i class="fas fa-user-plus"></i> Add Contact</button>
                <input type="text" class="contacts-search" placeholder="Search contacts...">
                <div class="contacts-list" id="contacts-items-${windowId}">
                    <div class="contact-item">
                        <i class="fas fa-user-circle"></i>
                        <div>
                            <span class="contact-name">John Doe</span>
                            <span class="contact-email">john@example.com</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 80: File Transfer
const FileTransferApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="file-transfer-app">
                <div class="ft-dropzone" id="ft-zone-${windowId}">
                    <i class="fas fa-cloud-upload-alt" style="font-size:60px;"></i>
                    <p>Drag & drop files here</p>
                </div>
                <div class="ft-transfers" id="ft-list-${windowId}">
                    <div class="ft-item">
                        <i class="fas fa-file"></i>
                        <span>document.pdf</span>
                        <div class="ft-progress"><div class="ft-bar" style="width:75%"></div></div>
                        <span>75%</span>
                    </div>
                </div>
            </div>
        `;
    }
};

// ============================================
// FITUR 81-90: Educational Tools
// ============================================

// Fitur 81: Flashcards App
const FlashcardsApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="flashcards-app">
                <div class="fc-card" id="fc-current-${windowId}">
                    <div class="fc-front">Question?</div>
                    <div class="fc-back hidden">Answer</div>
                </div>
                <div class="fc-controls">
                    <button id="fc-prev-${windowId}">Previous</button>
                    <button id="fc-flip-${windowId}">Flip</button>
                    <button id="fc-next-${windowId}">Next</button>
                </div>
            </div>
        `;
    }
};

// Fitur 82: Periodic Table
const PeriodicTableApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="periodic-table-app">
                <div class="pt-grid" id="pt-elements-${windowId}">
                    <div class="pt-element"><span>H</span><small>1</small></div>
                    <div class="pt-element"><span>He</span><small>2</small></div>
                </div>
                <div class="pt-info" id="pt-details-${windowId}">Select an element</div>
            </div>
        `;
    }
};

// Fitur 83: Calculator Scientific
const ScientificCalcApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="scientific-calc-app">
                <div class="sc-display" id="sc-result-${windowId}">0</div>
                <div class="sc-buttons">
                    <button class="sc-func">sin</button>
                    <button class="sc-func">cos</button>
                    <button class="sc-func">tan</button>
                    <button class="sc-func">log</button>
                    <button class="sc-num">7</button>
                    <button class="sc-num">8</button>
                    <button class="sc-num">9</button>
                    <button class="sc-op">/</button>
                </div>
            </div>
        `;
    }
};

// Fitur 84: World Clock
const WorldClockApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="world-clock-app">
                <div class="wc-clocks" id="wc-list-${windowId}">
                    <div class="wc-clock">
                        <span class="wc-city">Jakarta</span>
                        <span class="wc-time" id="wc-jkt-${windowId}">--:--</span>
                    </div>
                    <div class="wc-clock">
                        <span class="wc-city">New York</span>
                        <span class="wc-time" id="wc-ny-${windowId}">--:--</span>
                    </div>
                </div>
                <button id="wc-add-${windowId}">Add City</button>
            </div>
        `;
    }
};

// Fitur 85: Currency Converter
const CurrencyConverterApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="currency-converter-app">
                <div class="cc-inputs">
                    <input type="number" id="cc-amount-${windowId}" value="1">
                    <select id="cc-from-${windowId}">
                        <option>USD</option>
                        <option>EUR</option>
                        <option>IDR</option>
                    </select>
                    <select id="cc-to-${windowId}">
                        <option>IDR</option>
                        <option>USD</option>
                        <option>EUR</option>
                    </select>
                </div>
                <div class="cc-result" id="cc-result-${windowId}">1 USD = 15,500 IDR</div>
            </div>
        `;
    }
};

// Fitur 86: Language Translator
const TranslatorApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="translator-app">
                <div class="tr-langs">
                    <select><option>English</option><option>Indonesian</option></select>
                    <select><option>Indonesian</option><option>English</option></select>
                </div>
                <textarea id="tr-input-${windowId}" placeholder="Enter text..."></textarea>
                <textarea id="tr-output-${windowId}" readonly placeholder="Translation..."></textarea>
                <button id="tr-translate-${windowId}">Translate</button>
            </div>
        `;
    }
};

// Fitur 87: Dictionary
const DictionaryApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="dictionary-app">
                <input type="text" id="dict-word-${windowId}" placeholder="Search word...">
                <button id="dict-search-${windowId}">Search</button>
                <div class="dict-result" id="dict-definition-${windowId}">
                    <h3 id="dict-word-display"></h3>
                    <p id="dict-pronunciation"></p>
                    <p id="dict-meaning"></p>
                </div>
            </div>
        `;
    }
};

// Fitur 88: Quiz App
const QuizApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="quiz-app">
                <div class="quiz-header">
                    <span>Question 1/10</span>
                    <span>Score: <span id="quiz-score-${windowId}">0</span></span>
                </div>
                <div class="quiz-question" id="quiz-question-${windowId}">What is the capital of Indonesia?</div>
                <div class="quiz-options" id="quiz-options-${windowId}">
                    <button class="quiz-option">Jakarta</button>
                    <button class="quiz-option">Bandung</button>
                    <button class="quiz-option">Surabaya</button>
                    <button class="quiz-option">Medan</button>
                </div>
            </div>
        `;
    }
};

// Fitur 89: Typing Test
const TypingTestApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="typing-test-app">
                <div class="tt-text" id="tt-passage-${windowId}">The quick brown fox jumps over the lazy dog.</div>
                <textarea id="tt-input-${windowId}" placeholder="Start typing..."></textarea>
                <div class="tt-stats">
                    <span>WPM: <span id="tt-wpm-${windowId}">0</span></span>
                    <span>Accuracy: <span id="tt-acc-${windowId}">0%</span></span>
                </div>
                <button id="tt-start-${windowId}">Start Test</button>
            </div>
        `;
    }
};

// Fitur 90: Mind Map
const MindMapApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="mindmap-app">
                <div class="mm-toolbar">
                    <button id="mm-add-${windowId}">Add Node</button>
                    <button id="mm-delete-${windowId}">Delete Node</button>
                    <button id="mm-export-${windowId}">Export</button>
                </div>
                <div class="mm-canvas" id="mm-board-${windowId}">
                    <div class="mm-node central">Central Idea</div>
                </div>
            </div>
        `;
    }
};

// ============================================
// FITUR 91-100: Advanced Features
// ============================================

// Fitur 91: Virtual Machine Manager
const VMManagerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="vm-manager-app">
                <button id="vm-create-${windowId}">Create VM</button>
                <div class="vm-list" id="vm-vms-${windowId}">
                    <div class="vm-item">
                        <span class="vm-name">Ubuntu Server</span>
                        <span class="vm-status running">Running</span>
                        <span class="vm-ram">2 GB RAM</span>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 92: Container Manager
const ContainerManagerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="container-manager-app">
                <div class="cm-toolbar">
                    <button id="cm-run-${windowId}">Run Container</button>
                    <button id="cm-images-${windowId}">Images</button>
                </div>
                <div class="cm-list" id="cm-containers-${windowId}">
                    <div class="cm-item">
                        <span class="cm-name">nginx:latest</span>
                        <span class="cm-status">Up 2 hours</span>
                        <span class="cm-ports">80:80</span>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 93: Database Manager
const DatabaseManagerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="database-manager-app">
                <div class="dm-connections" id="dm-dbs-${windowId}">
                    <div class="dm-db">
                        <i class="fas fa-database"></i>
                        <span>MySQL - localhost</span>
                    </div>
                </div>
                <div class="dm-query">
                    <textarea placeholder="SQL Query..."></textarea>
                    <button>Execute</button>
                </div>
            </div>
        `;
    }
};

// Fitur 94: Remote Desktop
const RemoteDesktopApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="remote-desktop-app">
                <input type="text" placeholder="Remote IP/Hostname">
                <button id="rd-connect-${windowId}">Connect</button>
                <div class="rd-screen" id="rd-display-${windowId}">
                    <i class="fas fa-desktop" style="font-size:80px;"></i>
                    <p>Disconnected</p>
                </div>
            </div>
        `;
    }
};

// Fitur 95: Terminal SSH Client
const SSHClientApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="ssh-client-app">
                <div class="ssh-connections">
                    <input type="text" placeholder="username@hostname">
                    <input type="password" placeholder="Password">
                    <button id="ssh-connect-${windowId}">Connect</button>
                </div>
                <div class="ssh-terminal" id="ssh-term-${windowId}">
                    <div class="terminal-output">Not connected</div>
                </div>
            </div>
        `;
    }
};

// Fitur 96: FTP Client
const FTPClientApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="ftp-client-app">
                <div class="ftp-toolbar">
                    <input type="text" placeholder="ftp://server.com">
                    <button id="ftp-connect-${windowId}">Connect</button>
                </div>
                <div class="ftp-content">
                    <div class="ftp-local">
                        <h4>Local</h4>
                        <div class="ftp-files" id="ftp-local-files-${windowId}"></div>
                    </div>
                    <div class="ftp-remote">
                        <h4>Remote</h4>
                        <div class="ftp-files" id="ftp-remote-files-${windowId}"></div>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 97: Network Scanner
const NetworkScannerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="network-scanner-app">
                <button id="ns-scan-${windowId}">Scan Network</button>
                <div class="ns-results" id="ns-devices-${windowId}">
                    <div class="ns-device">
                        <i class="fas fa-laptop"></i>
                        <span>192.168.1.100</span>
                        <span>customuser-pc</span>
                    </div>
                </div>
            </div>
        `;
    }
};

// Fitur 98: Port Scanner
const PortScannerApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="port-scanner-app">
                <input type="text" id="ps-host-${windowId}" placeholder="Target IP/Hostname">
                <input type="text" id="ps-ports-${windowId}" placeholder="Port range (e.g., 1-1000)">
                <button id="ps-scan-${windowId}">Scan</button>
                <div class="ps-results" id="ps-ports-found-${windowId}"></div>
            </div>
        `;
    }
};

// Fitur 99: Bandwidth Monitor
const BandwidthMonitorApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="bandwidth-monitor-app">
                <div class="bm-graph" id="bm-chart-${windowId}">
                    <canvas width="600" height="300"></canvas>
                </div>
                <div class="bm-stats">
                    <div>Download: <span id="bm-down-${windowId}">0 KB/s</span></div>
                    <div>Upload: <span id="bm-up-${windowId}">0 KB/s</span></div>
                    <div>Total: <span id="bm-total-${windowId}">0 MB</span></div>
                </div>
            </div>
        `;
    }
};

// Fitur 100: System Benchmark
const BenchmarkApp = {
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="benchmark-app">
                <div class="bm-tests">
                    <label><input type="checkbox" checked> CPU Test</label>
                    <label><input type="checkbox" checked> Memory Test</label>
                    <label><input type="checkbox" checked> Disk Test</label>
                    <label><input type="checkbox" checked> Graphics Test</label>
                </div>
                <button id="bm-run-${windowId}">Run Benchmark</button>
                <div class="bm-results" id="bm-scores-${windowId}">
                    <div class="bm-score">CPU: --</div>
                    <div class="bm-score">Memory: --</div>
                    <div class="bm-score">Disk: --</div>
                    <div class="bm-score">Graphics: --</div>
                    <div class="bm-total">Total Score: --</div>
                </div>
            </div>
        `;
    }
};

// ============================================
// Register All New Apps
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    if (window.customOS && window.customOS.apps) {
        // Add all new applications to the OS
        window.customOS.apps.imageviewer = { title: 'Image Viewer', icon: 'fa-image', width: '700px', height: '500px', init: (windowId) => ImageViewerApp.init(windowId) };
        window.customOS.apps.musicplayer = { title: 'Music Player', icon: 'fa-music', width: '400px', height: '500px', init: (windowId) => MusicPlayerApp.init(windowId) };
        window.customOS.apps.videoplayer = { title: 'Video Player', icon: 'fa-video', width: '700px', height: '500px', init: (windowId) => VideoPlayerApp.init(windowId) };
        window.customOS.apps.calendar = { title: 'Calendar', icon: 'fa-calendar', width: '500px', height: '450px', init: (windowId) => CalendarApp.init(windowId) };
        window.customOS.apps.weather = { title: 'Weather', icon: 'fa-cloud-sun', width: '400px', height: '500px', init: (windowId) => WeatherApp.init(windowId) };
        window.customOS.apps.codeeditor = { title: 'Code Editor', icon: 'fa-code', width: '800px', height: '600px', init: (windowId) => CodeEditorApp.init(windowId) };
        window.customOS.apps.terminalmux = { title: 'Terminal Multiplexer', icon: 'fa-terminal', width: '800px', height: '500px', init: (windowId) => TerminalMuxApp.init(windowId) };
        window.customOS.apps.packagemanager = { title: 'Package Manager', icon: 'fa-box', width: '700px', height: '500px', init: (windowId) => PackageManagerApp.init(windowId) };
        window.customOS.apps.systemlogs = { title: 'System Logs', icon: 'fa-file-alt', width: '700px', height: '500px', init: (windowId) => SystemLogsApp.init(windowId) };
        window.customOS.apps.networkconfig = { title: 'Network Config', icon: 'fa-network-wired', width: '600px', height: '500px', init: (windowId) => NetworkConfigApp.init(windowId) };
        window.customOS.apps.todolist = { title: 'Todo List', icon: 'fa-tasks', width: '500px', height: '450px', init: (windowId) => TodoListApp.init(windowId) };
        window.customOS.apps.pomodoro = { title: 'Pomodoro Timer', icon: 'fa-clock', width: '400px', height: '400px', init: (windowId) => PomodoroApp.init(windowId) };
        window.customOS.apps.stopwatch = { title: 'Stopwatch', icon: 'fa-stopwatch', width: '400px', height: '350px', init: (windowId) => StopwatchApp.init(windowId) };
        window.customOS.apps.converter = { title: 'Unit Converter', icon: 'fa-exchange-alt', width: '450px', height: '400px', init: (windowId) => ConverterApp.init(windowId) };
        window.customOS.apps.passwordgen = { title: 'Password Generator', icon: 'fa-key', width: '450px', height: '400px', init: (windowId) => PasswordGenApp.init(windowId) };
        window.customOS.apps.qrcode = { title: 'QR Code Generator', icon: 'fa-qrcode', width: '400px', height: '500px', init: (windowId) => QRCodeApp.init(windowId) };
        window.customOS.apps.colorpicker = { title: 'Color Picker', icon: 'fa-eye-dropper', width: '500px', height: '450px', init: (windowId) => ColorPickerApp.init(windowId) };
        window.customOS.apps.textstats = { title: 'Text Statistics', icon: 'fa-chart-bar', width: '500px', height: '450px', init: (windowId) => TextStatsApp.init(windowId) };
        window.customOS.apps.markdown = { title: 'Markdown Editor', icon: 'fa-markdown', width: '800px', height: '600px', init: (windowId) => MarkdownEditorApp.init(windowId) };
        window.customOS.apps.jsonformatter = { title: 'JSON Formatter', icon: 'fa-code', width: '700px', height: '500px', init: (windowId) => JSONFormatterApp.init(windowId) };
        window.customOS.apps.chess = { title: 'Chess', icon: 'fa-chess', width: '500px', height: '550px', init: (windowId) => ChessApp.init(windowId) };
        window.customOS.apps.tictactoe = { title: 'Tic Tac Toe', icon: 'fa-th', width: '400px', height: '450px', init: (windowId) => TicTacToeApp.init(windowId) };
        window.customOS.apps.snake = { title: 'Snake Game', icon: 'fa-gamepad', width: '450px', height: '500px', init: (windowId) => SnakeGameApp.init(windowId) };
        window.customOS.apps.tetris = { title: 'Tetris', icon: 'fa-shapes', width: '450px', height: '650px', init: (windowId) => TetrisApp.init(windowId) };
        window.customOS.apps.minesweeper = { title: 'Minesweeper', icon: 'fa-bomb', width: '400px', height: '500px', init: (windowId) => MinesweeperApp.init(windowId) };
        window.customOS.apps.memory = { title: 'Memory Game', icon: 'fa-brain', width: '450px', height: '500px', init: (windowId) => MemoryGameApp.init(windowId) };
        window.customOS.apps.sudoku = { title: 'Sudoku', icon: 'fa-border-all', width: '500px', height: '600px', init: (windowId) => SudokuApp.init(windowId) };
        window.customOS.apps.drawing = { title: 'Drawing', icon: 'fa-paint-brush', width: '650px', height: '500px', init: (windowId) => DrawingApp.init(windowId) };
        window.customOS.apps.piano = { title: 'Piano', icon: 'fa-music', width: '600px', height: '350px', init: (windowId) => PianoApp.init(windowId) };
        window.customOS.apps.radio = { title: 'Radio', icon: 'fa-broadcast-tower', width: '450px', height: '500px', init: (windowId) => RadioApp.init(windowId) };
        window.customOS.apps.gitclient = { title: 'Git Client', icon: 'fa-code-branch', width: '700px', height: '500px', init: (windowId) => GitClientApp.init(windowId) };
        window.customOS.apps.apitester = { title: 'API Tester', icon: 'fa-plug', width: '700px', height: '500px', init: (windowId) => APITesterApp.init(windowId) };
        window.customOS.apps.regextester = { title: 'Regex Tester', icon: 'fa-search', width: '600px', height: '500px', init: (windowId) => RegexTesterApp.init(windowId) };
        window.customOS.apps.base64 = { title: 'Base64 Tool', icon: 'fa-exchange-alt', width: '600px', height: '450px', init: (windowId) => Base64App.init(windowId) };
        window.customOS.apps.hashgen = { title: 'Hash Generator', icon: 'fa-fingerprint', width: '600px', height: '500px', init: (windowId) => HashGeneratorApp.init(windowId) };
        window.customOS.apps.cronbuilder = { title: 'Cron Builder', icon: 'fa-clock', width: '550px', height: '450px', init: (windowId) => CronBuilderApp.init(windowId) };
        window.customOS.apps.sqlbuilder = { title: 'SQL Builder', icon: 'fa-database', width: '600px', height: '450px', init: (windowId) => SQLBuilderApp.init(windowId) };
        window.customOS.apps.loremipsum = { title: 'Lorem Ipsum', icon: 'fa-paragraph', width: '600px', height: '450px', init: (windowId) => LoremIpsumApp.init(windowId) };
        window.customOS.apps.diffchecker = { title: 'Diff Checker', icon: 'fa-columns', width: '800px', height: '500px', init: (windowId) => DiffCheckerApp.init(windowId) };
        window.customOS.apps.useragent = { title: 'User Agent Parser', icon: 'fa-info-circle', width: '600px', height: '400px', init: (windowId) => UserAgentApp.init(windowId) };
        window.customOS.apps.processmanager = { title: 'Process Manager', icon: 'fa-tasks', width: '800px', height: '500px', init: (windowId) => ProcessManagerApp.init(windowId) };
        window.customOS.apps.servicemanager = { title: 'Service Manager', icon: 'fa-cogs', width: '600px', height: '450px', init: (windowId) => ServiceManagerApp.init(windowId) };
        window.customOS.apps.usermanager = { title: 'User Manager', icon: 'fa-users', width: '600px', height: '450px', init: (windowId) => UserManagerApp.init(windowId) };
        window.customOS.apps.backup = { title: 'Backup Utility', icon: 'fa-hdd', width: '600px', height: '450px', init: (windowId) => BackupApp.init(windowId) };
        window.customOS.apps.diskcleaner = { title: 'Disk Cleaner', icon: 'fa-broom', width: '550px', height: '450px', init: (windowId) => DiskCleanerApp.init(windowId) };
        window.customOS.apps.startupmanager = { title: 'Startup Manager', icon: 'fa-rocket', width: '600px', height: '450px', init: (windowId) => StartupManagerApp.init(windowId) };
        window.customOS.apps.fontviewer = { title: 'Font Viewer', icon: 'fa-font', width: '600px', height: '500px', init: (windowId) => FontViewerApp.init(windowId) };
        window.customOS.apps.iconviewer = { title: 'Icon Viewer', icon: 'fa-icons', width: '600px', height: '500px', init: (windowId) => IconViewerApp.init(windowId) };
        window.customOS.apps.shortcuts = { title: 'Keyboard Shortcuts', icon: 'fa-keyboard', width: '550px', height: '450px', init: (windowId) => ShortcutsApp.init(windowId) };
        window.customOS.apps.aboutcomputer = { title: 'About Computer', icon: 'fa-desktop', width: '500px', height: '550px', init: (windowId) => AboutComputerApp.init(windowId) };
        window.customOS.apps.emailclient = { title: 'Email Client', icon: 'fa-envelope', width: '800px', height: '550px', init: (windowId) => EmailClientApp.init(windowId) };
        window.customOS.apps.chat = { title: 'Chat', icon: 'fa-comments', width: '700px', height: '500px', init: (windowId) => ChatApp.init(windowId) };
        window.customOS.apps.rssreader = { title: 'RSS Reader', icon: 'fa-rss', width: '700px', height: '500px', init: (windowId) => RSSReaderApp.init(windowId) };
        window.customOS.apps.news = { title: 'News Aggregator', icon: 'fa-newspaper', width: '700px', height: '550px', init: (windowId) => NewsAggregatorApp.init(windowId) };
        window.customOS.apps.socialmedia = { title: 'Social Media', icon: 'fa-share-alt', width: '700px', height: '550px', init: (windowId) => SocialMediaApp.init(windowId) };
        window.customOS.apps.videocall = { title: 'Video Call', icon: 'fa-video', width: '700px', height: '500px', init: (windowId) => VideoCallApp.init(windowId) };
        window.customOS.apps.screenshare = { title: 'Screen Sharing', icon: 'fa-desktop', width: '650px', height: '500px', init: (windowId) => ScreenShareApp.init(windowId) };
        window.customOS.apps.voicerecorder = { title: 'Voice Recorder', icon: 'fa-microphone', width: '450px', height: '500px', init: (windowId) => VoiceRecorderApp.init(windowId) };
        window.customOS.apps.contacts = { title: 'Contacts', icon: 'fa-address-book', width: '600px', height: '500px', init: (windowId) => ContactsApp.init(windowId) };
        window.customOS.apps.filetransfer = { title: 'File Transfer', icon: 'fa-cloud-upload-alt', width: '600px', height: '500px', init: (windowId) => FileTransferApp.init(windowId) };
        window.customOS.apps.flashcards = { title: 'Flashcards', icon: 'fa-clone', width: '500px', height: '450px', init: (windowId) => FlashcardsApp.init(windowId) };
        window.customOS.apps.periodictable = { title: 'Periodic Table', icon: 'fa-flask', width: '700px', height: '550px', init: (windowId) => PeriodicTableApp.init(windowId) };
        window.customOS.apps.scientificcalc = { title: 'Scientific Calculator', icon: 'fa-calculator', width: '450px', height: '500px', init: (windowId) => ScientificCalcApp.init(windowId) };
        window.customOS.apps.worldclock = { title: 'World Clock', icon: 'fa-globe', width: '500px', height: '450px', init: (windowId) => WorldClockApp.init(windowId) };
        window.customOS.apps.currencyconverter = { title: 'Currency Converter', icon: 'fa-dollar-sign', width: '450px', height: '400px', init: (windowId) => CurrencyConverterApp.init(windowId) };
        window.customOS.apps.translator = { title: 'Translator', icon: 'fa-language', width: '600px', height: '450px', init: (windowId) => TranslatorApp.init(windowId) };
        window.customOS.apps.dictionary = { title: 'Dictionary', icon: 'fa-book', width: '550px', height: '500px', init: (windowId) => DictionaryApp.init(windowId) };
        window.customOS.apps.quiz = { title: 'Quiz', icon: 'fa-question-circle', width: '600px', height: '450px', init: (windowId) => QuizApp.init(windowId) };
        window.customOS.apps.typingtest = { title: 'Typing Test', icon: 'fa-keyboard', width: '650px', height: '450px', init: (windowId) => TypingTestApp.init(windowId) };
        window.customOS.apps.mindmap = { title: 'Mind Map', icon: 'fa-project-diagram', width: '800px', height: '600px', init: (windowId) => MindMapApp.init(windowId) };
        window.customOS.apps.vmmanager = { title: 'VM Manager', icon: 'fa-server', width: '700px', height: '500px', init: (windowId) => VMManagerApp.init(windowId) };
        window.customOS.apps.containermanager = { title: 'Container Manager', icon: 'fa-boxes', width: '700px', height: '500px', init: (windowId) => ContainerManagerApp.init(windowId) };
        window.customOS.apps.databasemanager = { title: 'Database Manager', icon: 'fa-database', width: '700px', height: '550px', init: (windowId) => DatabaseManagerApp.init(windowId) };
        window.customOS.apps.remotedesktop = { title: 'Remote Desktop', icon: 'fa-remote', width: '800px', height: '600px', init: (windowId) => RemoteDesktopApp.init(windowId) };
        window.customOS.apps.sshclient = { title: 'SSH Client', icon: 'fa-terminal', width: '800px', height: '550px', init: (windowId) => SSHClientApp.init(windowId) };
        window.customOS.apps.ftpclient = { title: 'FTP Client', icon: 'fa-server', width: '800px', height: '550px', init: (windowId) => FTPClientApp.init(windowId) };
        window.customOS.apps.networkscanner = { title: 'Network Scanner', icon: 'fa-wifi', width: '700px', height: '500px', init: (windowId) => NetworkScannerApp.init(windowId) };
        window.customOS.apps.portscanner = { title: 'Port Scanner', icon: 'fa-network-wired', width: '600px', height: '450px', init: (windowId) => PortScannerApp.init(windowId) };
        window.customOS.apps.bandwidthmonitor = { title: 'Bandwidth Monitor', icon: 'fa-chart-line', width: '700px', height: '450px', init: (windowId) => BandwidthMonitorApp.init(windowId) };
        window.customOS.apps.benchmark = { title: 'System Benchmark', icon: 'fa-tachometer-alt', width: '650px', height: '500px', init: (windowId) => BenchmarkApp.init(windowId) };
        
        console.log('100 additional features registered successfully!');
    }
});

console.log('CustomOS 100 Features Module loaded!');

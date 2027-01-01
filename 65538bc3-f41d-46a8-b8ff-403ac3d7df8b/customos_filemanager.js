/* CustomOS Applications Additional Styles */

/* File Manager Styles */
.file-manager {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.fm-toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px;
    background: rgba(0, 0, 0, 0.2);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.fm-btn {
    padding: 6px 12px;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    border-radius: 4px;
    color: var(--text-light);
    cursor: pointer;
    transition: all 0.3s;
}

.fm-btn:hover {
    background: rgba(255, 255, 255, 0.2);
}

.fm-path {
    flex: 1;
    padding: 6px 12px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 4px;
    font-family: monospace;
    font-size: 13px;
}

.fm-content {
    flex: 1;
    overflow: auto;
    padding: 10px;
}

.fm-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
    gap: 10px;
}

.fm-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 10px;
    border-radius: var(--border-radius);
    cursor: pointer;
    transition: all 0.3s;
}

.fm-item:hover {
    background: rgba(255, 255, 255, 0.1);
}

.fm-item i {
    font-size: 32px;
    margin-bottom: 8px;
}

.fm-item i.fa-folder {
    color: #fbbf24;
}

.fm-item i.fa-file {
    color: var(--text-dim);
}

.fm-item span {
    font-size: 12px;
    text-align: center;
    word-break: break-word;
}

.fm-statusbar {
    padding: 8px 12px;
    background: rgba(0, 0, 0, 0.2);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 12px;
    color: var(--text-dim);
}

/* Browser Styles */
.browser-app {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.browser-toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px;
    background: rgba(0, 0, 0, 0.2);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.browser-btn {
    padding: 6px 12px;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    border-radius: 4px;
    color: var(--text-light);
    cursor: pointer;
    transition: all 0.3s;
}

.browser-btn:hover {
    background: rgba(255, 255, 255, 0.2);
}

.browser-url {
    flex: 1;
    padding: 8px 12px;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 4px;
    color: var(--text-light);
    outline: none;
}

.browser-url:focus {
    border-color: var(--accent-color);
}

.browser-content {
    flex: 1;
    background: white;
    overflow: hidden;
}

.browser-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: #4a5568;
    text-align: center;
    padding: 20px;
}

/* Editor Styles */
.editor-app {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.editor-toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px;
    background: rgba(0, 0, 0, 0.2);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.editor-btn {
    padding: 6px 12px;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    border-radius: 4px;
    color: var(--text-light);
    cursor: pointer;
    transition: all 0.3s;
}

.editor-btn:hover {
    background: rgba(255, 255, 255, 0.2);
}

.editor-filename {
    margin-left: auto;
    font-size: 13px;
    color: var(--text-dim);
}

.editor-textarea {
    flex: 1;
    padding: 15px;
    background: rgba(0, 0, 0, 0.2);
    border: none;
    color: var(--text-light);
    font-family: 'Consolas', 'Monaco', monospace;
    font-size: 14px;
    resize: none;
    outline: none;
}

.editor-statusbar {
    display: flex;
    justify-content: space-between;
    padding: 8px 12px;
    background: rgba(0, 0, 0, 0.2);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 12px;
    color: var(--text-dim);
}

/* Calculator Styles */
.calculator-app {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 10px;
}

.calc-display {
    padding: 20px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: var(--border-radius);
    text-align: right;
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 15px;
    min-height: 70px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
}

.calc-buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    flex: 1;
}

.calc-btn {
    padding: 15px;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    border-radius: var(--border-radius);
    color: var(--text-light);
    font-size: 18px;
    cursor: pointer;
    transition: all 0.3s;
}

.calc-btn:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.05);
}

.calc-op {
    background: rgba(66, 153, 225, 0.3);
}

.calc-op:hover {
    background: rgba(66, 153, 225, 0.5);
}

.calc-eq {
    background: var(--accent-color);
}

.calc-eq:hover {
    background: #3182ce;
}

/* Settings Styles */
.settings-app {
    display: flex;
    height: 100%;
}

.settings-sidebar {
    width: 200px;
    background: rgba(0, 0, 0, 0.2);
    border-right: 1px solid rgba(255, 255, 255, 0.1);
    padding: 10px 0;
}

.settings-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 20px;
    cursor: pointer;
    transition: all 0.3s;
}

.settings-item:hover {
    background: rgba(255, 255, 255, 0.1);
}

.settings-item.active {
    background: rgba(66, 153, 225, 0.3);
    border-left: 3px solid var(--accent-color);
}

.settings-item i {
    width: 20px;
    color: var(--accent-color);
}

.settings-content {
    flex: 1;
    padding: 20px;
    overflow: auto;
}

.settings-section h2 {
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.setting-group {
    margin-bottom: 20px;
}

.setting-group label {
    display: block;
    margin-bottom: 8px;
    color: var(--text-dim);
    font-size: 14px;
}

.setting-input {
    width: 100%;
    padding: 10px;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: var(--border-radius);
    color: var(--text-light);
    outline: none;
}

.setting-input:focus {
    border-color: var(--accent-color);
}

.btn-primary {
    padding: 10px 20px;
    background: var(--accent-color);
    border: none;
    border-radius: var(--border-radius);
    color: white;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-primary:hover {
    background: #3182ce;
}

.about-info p {
    margin: 10px 0;
    padding: 8px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

/* Monitor Styles */
.monitor-app {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.monitor-tabs {
    display: flex;
    gap: 5px;
    padding: 10px;
    background: rgba(0, 0, 0, 0.2);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.monitor-tab {
    padding: 8px 16px;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    border-radius: var(--border-radius);
    color: var(--text-light);
    cursor: pointer;
    transition: all 0.3s;
}

.monitor-tab:hover {
    background: rgba(255, 255, 255, 0.2);
}

.monitor-tab.active {
    background: var(--accent-color);
}

.monitor-content {
    flex: 1;
    padding: 20px;
    overflow: auto;
}

.monitor-stat {
    margin-bottom: 25px;
}

.monitor-stat h3 {
    margin-bottom: 10px;
    font-size: 16px;
}

.progress-bar {
    height: 20px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 10px;
    overflow: hidden;
    margin-bottom: 8px;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent-color), #63b3ed);
    transition: width 0.5s ease;
    border-radius: 10px;
}

.process-list table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
}

.process-list th,
.process-list td {
    padding: 10px;
    text-align: left;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.process-list th {
    background: rgba(0, 0, 0, 0.2);
    color: var(--text-dim);
    font-weight: normal;
    font-size: 13px;
}

.process-list tr:hover {
    background: rgba(255, 255, 255, 0.05);
}

/* Terminal Styles */
.terminal-app {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #1a1a2e;
    font-family: 'Consolas', 'Monaco', monospace;
    font-size: 14px;
    padding: 10px;
    overflow: hidden;
}

.terminal-output {
    flex: 1;
    overflow-y: auto;
    margin-bottom: 10px;
}

.terminal-line {
    margin: 2px 0;
    line-height: 1.5;
}

.terminal-line.info {
    color: #63b3ed;
}

.terminal-line.success {
    color: #48bb78;
}

.terminal-line.error {
    color: #f56565;
}

.terminal-line.warning {
    color: #ecc94b;
}

.terminal-line.directory {
    color: #fbbf24;
}

.terminal-line.file {
    color: #a0aec0;
}

.terminal-line.logo {
    color: #4299e1;
    font-weight: bold;
}

.terminal-input-line {
    display: flex;
    align-items: center;
    gap: 10px;
}

.terminal-prompt {
    color: #48bb78;
    font-weight: bold;
}

.terminal-input {
    flex: 1;
    background: transparent;
    border: none;
    color: var(--text-light);
    font-family: inherit;
    font-size: inherit;
    outline: none;
}

/* About App Styles */
.about-app {
    height: 100%;
    overflow: auto;
}

.about-details p {
    margin: 12px 0;
    font-size: 14px;
}

.about-details i {
    width: 25px;
    color: var(--accent-color);
}

/* Responsive adjustments */
@media (max-width: 600px) {
    .settings-sidebar {
        width: 150px;
    }
    
    .calc-buttons {
        gap: 5px;
    }
    
    .calc-btn {
        padding: 12px;
        font-size: 16px;
    }
}

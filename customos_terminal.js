// CustomOS Terminal Application
// Simulates a Linux terminal environment

const TerminalApp = {
    history: [],
    historyIndex: -1,
    
    init: (windowId) => {
        const content = document.getElementById(`content-${windowId}`);
        content.innerHTML = `
            <div class="terminal-app" id="terminal-${windowId}">
                <div class="terminal-output" id="terminal-output-${windowId}"></div>
                <div class="terminal-input-line">
                    <span class="terminal-prompt">customuser@customos:~$</span>
                    <input type="text" class="terminal-input" id="terminal-input-${windowId}" autofocus autocomplete="off" spellcheck="false">
                </div>
            </div>
        `;
        
        const output = document.getElementById(`terminal-output-${windowId}`);
        const input = document.getElementById(`terminal-input-${windowId}`);
        
        // Welcome message
        TerminalApp.printLine(output, 'CustomOS Terminal [Version 1.0]', 'info');
        TerminalApp.printLine(output, 'Debian GNU/Linux 12 (bookworm)', 'info');
        TerminalApp.printLine(output, 'Kernel: 4.19.91-c8dfc93.al7.x86_64', 'info');
        TerminalApp.printLine(output, '', '');
        TerminalApp.printLine(output, 'Type "help" for available commands.', 'success');
        TerminalApp.printLine(output, '', '');
        
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const command = input.value.trim();
                TerminalApp.executeCommand(command, windowId);
                TerminalApp.history.push(command);
                TerminalApp.historyIndex = TerminalApp.history.length;
                input.value = '';
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (TerminalApp.historyIndex > 0) {
                    TerminalApp.historyIndex--;
                    input.value = TerminalApp.history[TerminalApp.historyIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (TerminalApp.historyIndex < TerminalApp.history.length - 1) {
                    TerminalApp.historyIndex++;
                    input.value = TerminalApp.history[TerminalApp.historyIndex];
                } else {
                    TerminalApp.historyIndex = TerminalApp.history.length;
                    input.value = '';
                }
            }
        });
        
        // Keep focus on input
        content.addEventListener('click', () => input.focus());
        
        input.focus();
    },
    
    printLine: (output, text, type = '') => {
        const line = document.createElement('div');
        line.className = `terminal-line ${type}`;
        line.textContent = text;
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
    },
    
    executeCommand: (command, windowId) => {
        const output = document.getElementById(`terminal-output-${windowId}`);
        const prompt = document.querySelector(`#terminal-${windowId} .terminal-prompt`);
        
        // Print the command that was entered
        const cmdLine = document.createElement('div');
        cmdLine.className = 'terminal-line';
        cmdLine.innerHTML = `<span class="terminal-prompt">${prompt.textContent}</span> ${command}`;
        output.appendChild(cmdLine);
        
        if (!command) return;
        
        const parts = command.split(' ');
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);
        
        switch(cmd) {
            case 'help':
                TerminalApp.printLine(output, 'Available commands:', 'info');
                TerminalApp.printLine(output, '  help          - Show this help message');
                TerminalApp.printLine(output, '  clear         - Clear terminal screen');
                TerminalApp.printLine(output, '  whoami        - Display current user');
                TerminalApp.printLine(output, '  pwd           - Print working directory');
                TerminalApp.printLine(output, '  ls [path]     - List directory contents');
                TerminalApp.printLine(output, '  cd [path]     - Change directory');
                TerminalApp.printLine(output, '  cat [file]    - Display file contents');
                TerminalApp.printLine(output, '  echo [text]   - Display text');
                TerminalApp.printLine(output, '  date          - Display current date/time');
                TerminalApp.printLine(output, '  uname [-a]    - Display system information');
                TerminalApp.printLine(output, '  neofetch      - Display system info with logo');
                TerminalApp.printLine(output, '  history       - Show command history');
                TerminalApp.printLine(output, '  reboot        - Restart the system');
                TerminalApp.printLine(output, '  shutdown      - Shutdown the system');
                break;
                
            case 'clear':
                output.innerHTML = '';
                break;
                
            case 'whoami':
                TerminalApp.printLine(output, 'customuser');
                break;
                
            case 'pwd':
                TerminalApp.printLine(output, window.customOS.currentPath);
                break;
                
            case 'ls':
                const lsPath = args[0] || window.customOS.currentPath;
                const items = window.customOS.listDirectory(lsPath);
                if (items) {
                    items.forEach(item => {
                        const color = item.type === 'folder' ? 'directory' : 'file';
                        TerminalApp.printLine(output, item.name, color);
                    });
                } else {
                    TerminalApp.printLine(output, `ls: cannot access '${lsPath}': No such file or directory`, 'error');
                }
                break;
                
            case 'cd':
                if (!args[0] || args[0] === '~') {
                    window.customOS.currentPath = '/home/customuser';
                } else if (args[0] === '..') {
                    const parts = window.customOS.currentPath.split('/');
                    parts.pop();
                    window.customOS.currentPath = parts.join('/') || '/';
                } else {
                    const newPath = args[0].startsWith('/') ? args[0] : `${window.customOS.currentPath}/${args[0]}`;
                    if (window.customOS.listDirectory(newPath)) {
                        window.customOS.currentPath = newPath;
                    } else {
                        TerminalApp.printLine(output, `cd: ${args[0]}: No such file or directory`, 'error');
                    }
                }
                prompt.textContent = `customuser@customos:${window.customOS.currentPath}$`;
                break;
                
            case 'cat':
                if (!args[0]) {
                    TerminalApp.printLine(output, 'Usage: cat [filename]', 'error');
                } else {
                    const filePath = args[0].startsWith('/') ? args[0] : `${window.customOS.currentPath}/${args[0]}`;
                    const content = window.customOS.readFile(filePath);
                    if (content) {
                        TerminalApp.printLine(output, content);
                    } else {
                        TerminalApp.printLine(output, `cat: ${args[0]}: No such file`, 'error');
                    }
                }
                break;
                
            case 'echo':
                TerminalApp.printLine(output, args.join(' '));
                break;
                
            case 'date':
                TerminalApp.printLine(output, new Date().toString());
                break;
                
            case 'uname':
                if (args[0] === '-a') {
                    TerminalApp.printLine(output, 'Linux customos 4.19.91-c8dfc93.al7.x86_64 #1 SMP x86_64 GNU/Linux');
                } else {
                    TerminalApp.printLine(output, 'Linux');
                }
                break;
                
            case 'neofetch':
                TerminalApp.printLine(output, '', '');
                TerminalApp.printLine(output, '       ██████╗  █████╗ ██╗  ██╗   ', 'logo');
                TerminalApp.printLine(output, '       ██╔══██╗██╔══██╗██║  ██║   ', 'logo');
                TerminalApp.printLine(output, '       ██████╔╝███████║██║  ██║   ', 'logo');
                TerminalApp.printLine(output, '       ██╔══██╗██╔══██║██║  ██║   ', 'logo');
                TerminalApp.printLine(output, '       ██████╔╝██║  ██║╚██████╔╝   ', 'logo');
                TerminalApp.printLine(output, '       ╚═════╝ ╚═╝  ╚═╝ ╚═════╝    ', 'logo');
                TerminalApp.printLine(output, '', '');
                TerminalApp.printLine(output, `OS: CustomOS based on Debian GNU/Linux 12 (bookworm)`);
                TerminalApp.printLine(output, `Kernel: 4.19.91-c8dfc93.al7.x86_64`);
                TerminalApp.printLine(output, `Architecture: x86_64`);
                TerminalApp.printLine(output, `User: customuser`);
                TerminalApp.printLine(output, `Shell: CustomOS Terminal 1.0`);
                TerminalApp.printLine(output, '', '');
                break;
                
            case 'history':
                TerminalApp.history.forEach((cmd, index) => {
                    TerminalApp.printLine(output, `  ${index + 1}  ${cmd}`);
                });
                break;
                
            case 'reboot':
                TerminalApp.printLine(output, 'Rebooting system...', 'warning');
                setTimeout(() => window.customOS.restart(), 1000);
                break;
                
            case 'shutdown':
                TerminalApp.printLine(output, 'Shutting down system...', 'warning');
                setTimeout(() => window.customOS.shutdown(), 1000);
                break;
                
            default:
                TerminalApp.printLine(output, `Command not found: ${cmd}`, 'error');
                TerminalApp.printLine(output, 'Type "help" for available commands.', 'info');
        }
        
        output.scrollTop = output.scrollHeight;
    }
};

console.log('Terminal App loaded!');

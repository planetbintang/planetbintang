/**
 * Main JavaScript for Directory Management System
 * Handles interactions for '.' and '/' directory systems
 */

class DirectoryUI {
    constructor() {
        this.container = document.getElementById('directory-container');
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadDirectory();
    }
    
    bindEvents() {
        document.querySelectorAll('.file-item').forEach(item => {
            item.addEventListener('click', (e) => this.handleItemClick(e));
        });
    }
    
    async loadDirectory() {
        try {
            const response = await fetch('controller.php?action=list');
            const data = await response.json();
            this.renderDirectory(data);
        } catch (error) {
            console.error('Error loading directory:', error);
        }
    }
    
    renderDirectory(items) {
        if (!this.container) return;
        
        this.container.innerHTML = items.map(item => `
            <div class="file-item">
                <span class="file-icon">${this.getIcon(item)}</span>
                <span class="file-name">${item}</span>
            </div>
        `).join('');
    }
    
    getIcon(item) {
        const ext = item.split('.').pop();
        const isDir = item.includes('/');
        return isDir ? '📁' : this.getFileIcon(ext);
    }
    
    getFileIcon(ext) {
        const icons = {
            'php': '🐘',
            'html': '🌐',
            'css': '🎨',
            'js': '📜',
            'sql': '🗄️',
            'md': '📝'
        };
        return icons[ext] || '📄';
    }
    
    handleItemClick(e) {
        const fileName = e.target.closest('.file-item')
            .querySelector('.file-name').textContent;
        console.log('Clicked:', fileName);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new DirectoryUI();
});

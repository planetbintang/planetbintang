// Komponen antarmuka SoutheastApp

// Kelas komponen dialog
class Modal {
    constructor(options = {}) {
        this.title = options.title || '';
        this.content = options.content || '';
        this.onConfirm = options.onConfirm || null;
        this.onCancel = options.onCancel || null;
        this.confirmText = options.confirmText || 'Konfirmasi';
        this.cancelText = options.cancelText || 'Batal';
        this.element = null;
    }

    render() {
        const modal = document.createElement('div');
        modal.className = 'modaloverlay';
        modal.innerHTML = `
            <div class="modalcontent">
                <div class="modalheader">
                    <h2 class="modaltitle">${this.title}</h2>
                    <button class="modalclose">&times;</button>
                </div>
                <div class="modalbody">${this.content}</div>
                <div class="modalfooter">
                    <button class="btnsecondary modalcancel">${this.cancelText}</button>
                    <button class="btnprimary modalconfirm">${this.confirmText}</button>
                </div>
            </div>
        `;

        this.element = modal;
        return modal;
    }

    open() {
        if (!this.element) {
            this.render();
        }
        document.body.appendChild(this.element);
        document.body.style.overflow = 'hidden';

        // Event listeners
        const closeBtn = this.element.querySelector('.modalclose');
        const cancelBtn = this.element.querySelector('.modalcancel');
        const confirmBtn = this.element.querySelector('.modalconfirm');

        closeBtn.addEventListener('click', () => this.close());
        cancelBtn.addEventListener('click', () => {
            if (this.onCancel) this.onCancel();
            this.close();
        });
        confirmBtn.addEventListener('click', () => {
            if (this.onConfirm) this.onConfirm();
            this.close();
        });

        // Close on overlay click
        this.element.addEventListener('click', (e) => {
            if (e.target === this.element) {
                this.close();
            }
        });

        // Close on Escape key
        this.escHandler = (e) => {
            if (e.key === 'Escape') this.close();
        };
        document.addEventListener('keydown', this.escHandler);
    }

    close() {
        if (this.element) {
            this.element.remove();
            document.body.style.overflow = '';
        }
        if (this.escHandler) {
            document.removeEventListener('keydown', this.escHandler);
        }
    }
}

// Kelas pemberitahuan singkat
class Toast {
    constructor() {
        this.container = null;
    }

    ensureContainer() {
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.className = 'toastcontainer';
            this.container.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: 10px;
            `;
            document.body.appendChild(this.container);
        }
    }

    show(message, type = 'info', duration = 3000) {
        this.ensureContainer();

        const toast = document.createElement('div');
        toast.className = `alert alert${type}`;
        toast.style.cssText = `
            min-width: 300px;
            animation: slideIn 0.3s ease;
        `;
        toast.textContent = message;

        this.container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }

    success(message, duration) {
        this.show(message, 'success', duration);
    }

    error(message, duration) {
        this.show(message, 'error', duration);
    }

    warning(message, duration) {
        this.show(message, 'warning', duration);
    }

    info(message, duration) {
        this.show(message, 'info', duration);
    }
}

// Kelas komponen tab
class Tabs {
    constructor(containerSelector, options = {}) {
        this.container = document.querySelector(containerSelector);
        this.activeTab = options.defaultTab || 0;
        this.onChange = options.onChange || null;
        
        if (this.container) {
            this.init();
        }
    }

    init() {
        const tabButtons = this.container.querySelectorAll('.tabbutton');
        const tabContents = this.container.querySelectorAll('.tabcontent');

        tabButtons.forEach((button, index) => {
            button.addEventListener('click', () => this.switchTab(index));
            
            if (index === this.activeTab) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });

        tabContents.forEach((content, index) => {
            if (index === this.activeTab) {
                content.style.display = 'block';
            } else {
                content.style.display = 'none';
            }
        });
    }

    switchTab(index) {
        const tabButtons = this.container.querySelectorAll('.tabbutton');
        const tabContents = this.container.querySelectorAll('.tabcontent');

        tabButtons.forEach((button, i) => {
            if (i === index) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });

        tabContents.forEach((content, i) => {
            if (i === index) {
                content.style.display = 'block';
            } else {
                content.style.display = 'none';
            }
        });

        this.activeTab = index;

        if (this.onChange) {
            this.onChange(index);
        }
    }
}

// Kelas komponen akordeon
class Accordion {
    constructor(containerSelector, options = {}) {
        this.container = document.querySelector(containerSelector);
        this.allowMultiple = options.allowMultiple || false;
        
        if (this.container) {
            this.init();
        }
    }

    init() {
        const items = this.container.querySelectorAll('.accordionitem');
        
        items.forEach((item, index) => {
            const header = item.querySelector('.accordionheader');
            if (header) {
                header.addEventListener('click', () => this.toggleItem(index));
            }
        });
    }

    toggleItem(index) {
        const items = this.container.querySelectorAll('.accordionitem');
        const currentItem = items[index];
        const isExpanded = currentItem.classList.contains('expanded');

        if (!this.allowMultiple) {
            items.forEach(item => {
                item.classList.remove('expanded');
                const content = item.querySelector('.accordioncontent');
                if (content) {
                    content.style.maxHeight = '0';
                }
            });
        }

        if (!isExpanded) {
            currentItem.classList.add('expanded');
            const content = currentItem.querySelector('.accordioncontent');
            if (content) {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        }
    }

    expand(index) {
        const items = this.container.querySelectorAll('.accordionitem');
        if (items[index]) {
            items[index].classList.add('expanded');
            const content = items[index].querySelector('.accordioncontent');
            if (content) {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        }
    }

    collapse(index) {
        const items = this.container.querySelectorAll('.accordionitem');
        if (items[index]) {
            items[index].classList.remove('expanded');
            const content = items[index].querySelector('.accordioncontent');
            if (content) {
                content.style.maxHeight = '0';
            }
        }
    }
}

// Kelas komponen menu pilihan
class Dropdown {
    constructor(triggerSelector, menuSelector, options = {}) {
        this.trigger = document.querySelector(triggerSelector);
        this.menu = document.querySelector(menuSelector);
        this.isOpen = false;
        this.onSelect = options.onSelect || null;
        
        if (this.trigger && this.menu) {
            this.init();
        }
    }

    init() {
        this.trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });

        this.menu.querySelectorAll('.dropdownitem').forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const value = item.dataset.value;
                const label = item.textContent;
                
                if (this.onSelect) {
                    this.onSelect({ value, label });
                }
                
                this.close();
            });
        });

        document.addEventListener('click', () => {
            if (this.isOpen) {
                this.close();
            }
        });
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        this.isOpen = true;
        this.menu.style.display = 'block';
        this.trigger.setAttribute('aria-expanded', 'true');
    }

    close() {
        this.isOpen = false;
        this.menu.style.display = 'none';
        this.trigger.setAttribute('aria-expanded', 'false');
    }
}

// Inisialisasi komponen antarmuka secara global
const southeastToast = new Toast();

window.SoutheastUI = {
    Modal,
    Toast,
    Tabs,
    Accordion,
    Dropdown,
    toast: southeastToast
};

// Tambahkan animasi CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    
    .animatein {
        animation: fadeIn 0.5s ease;
    }
`;
document.head.appendChild(style);

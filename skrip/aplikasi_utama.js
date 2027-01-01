// JavaScript utama SoutheastApp

// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeAnimations();
    initializeFormValidation();
    initializeDataLoading();
});

// Fungsi navigasi
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.navmenu a, .sidemenu a, .docsmenu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Handle smooth scroll for anchor links
            if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobilemenutoggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
}

// Fungsi animasi
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animatein');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements with animate class
    const animateElements = document.querySelectorAll('.animateonview');
    animateElements.forEach(element => {
        observer.observe(element);
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('.btnprimary, .btnsecondary, .btnsuccess');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Fungsi validasi formulir
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
        
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearError(this);
            });
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    let isValid = true;
    
    // Clear previous errors
    clearError(field);
    
    // Check required fields
    if (field.hasAttribute('required') && !value) {
        showError(field, 'Bidang ini wajib diisi');
        isValid = false;
    }
    
    // Check email format
    if (fieldType === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(field, 'Format email tidak valid');
            isValid = false;
        }
    }
    
    // Check minimum length
    if (field.minLength > 0 && value.length < field.minLength) {
        showError(field, `Minimal ${field.minLength} karakter`);
        isValid = false;
    }
    
    // Check maximum length
    if (field.maxLength > 0 && value.length > field.maxLength) {
        showError(field, `Maksimal ${field.maxLength} karakter`);
        isValid = false;
    }
    
    if (isValid) {
        field.classList.add('valid');
    } else {
        field.classList.remove('valid');
    }
    
    return isValid;
}

function showError(field, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'formerror';
    errorDiv.textContent = message;
    
    const formGroup = field.closest('.formgroup') || field.parentElement;
    formGroup.appendChild(errorDiv);
    
    field.classList.add('error');
}

function clearError(field) {
    field.classList.remove('error', 'valid');
    const formGroup = field.closest('.formgroup') || field.parentElement;
    const existingError = formGroup.querySelector('.formerror');
    
    if (existingError) {
        existingError.remove();
    }
}

// Fungsi pemuatan data
function initializeDataLoading() {
    // Load data dasbor if on dashboard page
    const statCards = document.querySelectorAll('.statcard');
    if (statCards.length > 0) {
        loadDashboardData();
    }
    
    // Load table data if datatable exists
    const dataTable = document.querySelector('.datatable');
    if (dataTable) {
        loadTableData();
    }
}

async function loadDashboardData() {
    try {
        // Simulate API call
        const stats = await fetchStats();
        updateStatCards(stats);
    } catch (error) {
        console.error('Error loading data dasbor:', error);
        showNotification('Gagal memuat data dasbor', 'error');
    }
}

async function fetchStats() {
    // Simulated API response
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                totalUsers: 15234,
                activeToday: 3847,
                transactions: 1293,
                userGrowth: '+12.5%',
                activeGrowth: '+8.2%',
                transactionGrowth: '-2.1%'
            });
        }, 1000);
    });
}

function updateStatCards(stats) {
    const statNumbers = document.querySelectorAll('.statnumber');
    const trends = document.querySelectorAll('.stattrend');
    
    if (statNumbers.length >= 3) {
        animateNumber(statNumbers[0], stats.totalUsers);
        animateNumber(statNumbers[1], stats.activeToday);
        animateNumber(statNumbers[2], stats.transactions);
    }
    
    if (trends.length >= 3) {
        trends[0].textContent = stats.userGrowth;
        trends[1].textContent = stats.activeGrowth;
        trends[2].textContent = stats.transactionGrowth;
    }
}

function animateNumber(element, target) {
    const duration = 1000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString('id-ID');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString('id-ID');
        }
    }, 16);
}

async function loadTableData() {
    try {
        // Simulate API call
        const data = await fetchTableData();
        populateTable(data);
    } catch (error) {
        console.error('Error loading table data:', error);
    }
}

async function fetchTableData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                { user: 'Budi Santoso', activity: 'Login berhasil', time: '5 menit lalu', status: 'Aktif' },
                { user: 'Maria Garcia', activity: 'Update profil', time: '12 menit lalu', status: 'Aktif' },
                { user: 'Ahmad Ibrahim', activity: 'Upload dokumen', time: '25 menit lalu', status: 'Aktif' },
                { user: 'Siti Nurhaliza', activity: 'Logout', time: '1 jam lalu', status: 'Tidak aktif' }
            ]);
        }, 800);
    });
}

function populateTable(data) {
    const tbody = document.querySelector('.datatable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    data.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.user}</td>
            <td>${row.activity}</td>
            <td>${row.time}</td>
            <td><span class="statusbadge ${row.status === 'Aktif' ? 'success' : ''}">${row.status}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

// Sistem pemberitahuan
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert${type}`;
    notification.textContent = message;
    
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Fungsi utilitas
function toggleMobileMenu() {
    const navMenu = document.querySelector('.navmenu');
    if (navMenu) {
        navMenu.classList.toggle('show');
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Ekspor fungsi untuk penggunaan eksternal
window.SoutheastApp = {
    showNotification,
    validateForm,
    debounce,
    throttle
};

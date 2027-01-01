/**
 * Dashboard JavaScript for Hosting Panel
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    initTooltips();
    
    // Initialize sidebar toggle
    initSidebarToggle();
    
    // Load dynamic data
    loadDashboardData();
});

// Initialize Bootstrap tooltips
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Sidebar toggle for mobile
function initSidebarToggle() {
    const sidebarToggle = document.querySelector('.navbar-toggler');
    const sidebar = document.querySelector('#sidebarMenu');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('show');
        });
    }
}

// Load dashboard data dynamically
function loadDashboardData() {
    fetch('api/dashboard_stats.php')
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                updateStatsCards(data.stats);
            }
        })
        .catch(error => console.error('Error loading dashboard data:', error));
}

// Update stats cards with new data
function updateStatsCards(stats) {
    const domainCount = document.querySelector('.stats-card.bg-primary h2');
    const databaseCount = document.querySelector('.stats-card.bg-success h2');
    const diskUsage = document.querySelector('.stats-card.bg-warning h2');
    
    if (domainCount) domainCount.textContent = stats.domain_count || 0;
    if (databaseCount) databaseCount.textContent = stats.database_count || 0;
    if (diskUsage) diskUsage.textContent = formatBytes(stats.total_disk_usage || 0);
}

// Format bytes to human readable format
function formatBytes(bytes, precision = 2) {
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    bytes = Math.max(bytes, 0);
    const pow = Math.floor((bytes ? Math.log(bytes) : 0) / Math.log(1024));
    const formattedPow = Math.min(pow, units.length - 1);
    bytes /= Math.pow(1024, formattedPow);
    return Math.round(bytes * Math.pow(10, precision)) / Math.pow(10, precision) + ' ' + units[formattedPow];
}

// Confirm delete action
function confirmDelete(action, name) {
    return confirm(`Are you sure you want to ${action} "${name}"? This action cannot be undone.`);
}

// Show alert message
function showAlert(message, type = 'success') {
    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="close" data-dismiss="alert" aria-label="Close">
                <span aria-hidden="true">&times;</span>
            </button>
        </div>
    `;
    
    const mainContent = document.querySelector('main');
    const existingAlert = mainContent.querySelector('.alert');
    
    if (existingAlert) {
        existingAlert.remove();
    }
    
    mainContent.insertAdjacentHTML('afterbegin', alertHtml);
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
        const alert = mainContent.querySelector('.alert');
        if (alert) {
            alert.classList.remove('show');
            setTimeout(() => alert.remove(), 150);
        }
    }, 5000);
}

// File manager navigation
function navigateDirectory(path) {
    fetch(`api/file_manager.php?action=navigate&path=${encodeURIComponent(path)}`)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                renderFileBrowser(data.files, data.currentPath);
            } else {
                showAlert(data.message || 'Navigation failed', 'danger');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showAlert('An error occurred while navigating', 'danger');
        });
}

// Render file browser
function renderFileBrowser(files, currentPath) {
    const fileBrowser = document.querySelector('.file-browser-content');
    if (!fileBrowser) return;
    
    let html = `<div class="breadcrumb mb-3">
        <a href="#" onclick="navigateDirectory('/')" class="breadcrumb-item">Home</a>`;
    
    const pathParts = currentPath.split('/').filter(p => p);
    let累积 Path = '';
    pathParts.forEach((part, index) => {
        累积 Path += '/' + part;
        html += `<a href="#" onclick="navigateDirectory('${累积 Path}')" class="breadcrumb-item">${part}</a>`;
    });
    
    html += '</div><div class="row">';
    
    files.forEach(file => {
        const iconClass = file.is_dir ? 'folder-icon' : 
                         (file.type === 'image' ? 'image-icon' : 
                         (file.type === 'code' ? 'code-icon' : 'file-icon'));
        
        html += `
            <div class="col-md-3 col-sm-6 mb-3">
                <div class="file-item text-center p-3 border rounded" 
                     onclick="${file.is_dir ? `navigateDirectory('${file.path}')` : `openFile('${file.path}')`}">
                    <i class="fas ${file.is_dir ? 'fa-folder' : 'fa-file'} ${iconClass} fa-3x mb-2"></i>
                    <div class="file-name text-truncate" title="${file.name}">${file.name}</div>
                    <small class="text-muted">${file.size || ''}</small>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    fileBrowser.innerHTML = html;
}

// Open file in editor
function openFile(filePath) {
    window.location.href = `file_editor.php?file=${encodeURIComponent(filePath)}`;
}

// Create new folder
function createFolder(folderName) {
    if (!folderName) return;
    
    fetch('api/file_manager.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `action=create_folder&name=${encodeURIComponent(folderName)}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showAlert('Folder created successfully', 'success');
            navigateDirectory(data.currentPath || '/');
        } else {
            showAlert(data.message || 'Failed to create folder', 'danger');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showAlert('An error occurred', 'danger');
    });
}

// Upload file handler
function handleFileUpload(input) {
    const files = input.files;
    if (files.length === 0) return;
    
    const formData = new FormData();
    formData.append('action', 'upload');
    
    for (let i = 0; i < files.length; i++) {
        formData.append('files[]', files[i]);
    }
    
    fetch('api/file_manager.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showAlert('Files uploaded successfully', 'success');
            navigateDirectory(data.currentPath || '/');
        } else {
            showAlert(data.message || 'Upload failed', 'danger');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showAlert('Upload failed', 'danger');
    });
}

// Delete file/folder
function deleteItem(itemPath, itemType) {
    if (!confirm(`Are you sure you want to delete this ${itemType}?`)) return;
    
    fetch('api/file_manager.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `action=delete&path=${encodeURIComponent(itemPath)}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showAlert(`${itemType} deleted successfully`, 'success');
            navigateDirectory(data.currentPath || '/');
        } else {
            showAlert(data.message || 'Delete failed', 'danger');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showAlert('Delete failed', 'danger');
    });
}

// Refresh stats periodically
setInterval(() => {
    loadDashboardData();
}, 30000); // Refresh every 30 seconds

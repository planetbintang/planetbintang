-- Database Schema for Web Hosting Panel
-- Complete hosting management system

CREATE DATABASE IF NOT EXISTS hosting_panel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hosting_panel;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    role ENUM('admin', 'reseller', 'user') DEFAULT 'user',
    status ENUM('active', 'suspended', 'pending') DEFAULT 'active',
    disk_quota BIGINT DEFAULT 1073741824, -- 1GB default
    bandwidth_quota BIGINT DEFAULT 10737418240, -- 10GB default
    max_domains INT DEFAULT 5,
    max_databases INT DEFAULT 5,
    max_ftp_accounts INT DEFAULT 10,
    max_email_accounts INT DEFAULT 10,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_status (status)
) ENGINE=InnoDB;

-- Domains table
CREATE TABLE IF NOT EXISTS domains (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    domain_name VARCHAR(255) UNIQUE NOT NULL,
    subdomain_prefix VARCHAR(100),
    parent_domain_id INT NULL,
    document_root VARCHAR(500) NOT NULL,
    php_version VARCHAR(10) DEFAULT '7.4',
    ssl_enabled BOOLEAN DEFAULT FALSE,
    ssl_certificate TEXT,
    ssl_key TEXT,
    ssl_ca_bundle TEXT,
    status ENUM('active', 'suspended', 'pending', 'deleted') DEFAULT 'pending',
    disk_usage BIGINT DEFAULT 0,
    bandwidth_usage BIGINT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_domain_id) REFERENCES domains(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_domain_name (domain_name),
    INDEX idx_status (status)
) ENGINE=InnoDB;

-- Databases table
CREATE TABLE IF NOT EXISTS databases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    db_name VARCHAR(64) NOT NULL,
    db_username VARCHAR(64) NOT NULL,
    db_password_hash VARCHAR(255) NOT NULL,
    db_host VARCHAR(100) DEFAULT 'localhost',
    db_port INT DEFAULT 3306,
    size BIGINT DEFAULT 0,
    status ENUM('active', 'suspended', 'deleted') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_db_name (db_name),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB;

-- FTP Accounts table
CREATE TABLE IF NOT EXISTS ftp_accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    domain_id INT NULL,
    username VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    home_directory VARCHAR(500) NOT NULL,
    quota BIGINT DEFAULT 0,
    status ENUM('active', 'suspended', 'deleted') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE SET NULL,
    UNIQUE KEY unique_ftp_username (username),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB;

-- Email Accounts table
CREATE TABLE IF NOT EXISTS email_accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    domain_id INT NOT NULL,
    email_address VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    quota BIGINT DEFAULT 0,
    forwarded_to TEXT,
    auto_responder_enabled BOOLEAN DEFAULT FALSE,
    auto_responder_message TEXT,
    status ENUM('active', 'suspended', 'deleted') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE CASCADE,
    UNIQUE KEY unique_email (email_address),
    INDEX idx_user_id (user_id),
    INDEX idx_domain_id (domain_id)
) ENGINE=InnoDB;

-- SSL Certificates table
CREATE TABLE IF NOT EXISTS ssl_certificates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    domain_id INT NOT NULL,
    certificate_type ENUM('letsencrypt', 'custom', 'auto_ssl') DEFAULT 'letsencrypt',
    certificate TEXT,
    private_key TEXT,
    ca_bundle TEXT,
    status ENUM('active', 'expired', 'revoked', 'pending') DEFAULT 'pending',
    issued_at TIMESTAMP NULL,
    expires_at TIMESTAMP NULL,
    auto_renew BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE CASCADE,
    INDEX idx_domain_id (domain_id),
    INDEX idx_expires_at (expires_at)
) ENGINE=InnoDB;

-- Cron Jobs table
CREATE TABLE IF NOT EXISTS cron_jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    domain_id INT NULL,
    command TEXT NOT NULL,
    schedule_minute VARCHAR(10) DEFAULT '*',
    schedule_hour VARCHAR(10) DEFAULT '*',
    schedule_day VARCHAR(10) DEFAULT '*',
    schedule_month VARCHAR(10) DEFAULT '*',
    schedule_weekday VARCHAR(10) DEFAULT '*',
    description VARCHAR(255),
    status ENUM('active', 'inactive', 'deleted') DEFAULT 'active',
    last_run TIMESTAMP NULL,
    next_run TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_status (status)
) ENGINE=InnoDB;

-- DNS Records table
CREATE TABLE IF NOT EXISTS dns_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    domain_id INT NOT NULL,
    record_type ENUM('A', 'AAAA', 'CNAME', 'MX', 'TXT', 'NS', 'SRV', 'CAA') NOT NULL,
    name VARCHAR(255) NOT NULL,
    value TEXT NOT NULL,
    ttl INT DEFAULT 3600,
    priority INT DEFAULT 0,
    status ENUM('active', 'inactive', 'deleted') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE CASCADE,
    INDEX idx_domain_id (domain_id),
    INDEX idx_record_type (record_type)
) ENGINE=InnoDB;

-- Backups table
CREATE TABLE IF NOT EXISTS backups (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    domain_id INT NULL,
    backup_type ENUM('full', 'files', 'database', 'email') NOT NULL,
    backup_path VARCHAR(500) NOT NULL,
    size BIGINT DEFAULT 0,
    status ENUM('completed', 'failed', 'in_progress', 'deleted') DEFAULT 'in_progress',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (domain_id) REFERENCES domains(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_status (status)
) ENGINE=InnoDB;

-- Activity Logs table
CREATE TABLE IF NOT EXISTS activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    action VARCHAR(100) NOT NULL,
    description TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- Server Settings table
CREATE TABLE IF NOT EXISTS server_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    setting_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
    description VARCHAR(255),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Insert default admin user (password: admin123)
INSERT INTO users (username, email, password_hash, full_name, role, status, disk_quota, bandwidth_quota, max_domains, max_databases) 
VALUES ('admin', 'admin@localhost', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Administrator', 'admin', 'active', 107374182400, 1073741824000, 100, 100);

-- Insert default server settings
INSERT INTO server_settings (setting_key, setting_value, setting_type, description) VALUES
('site_name', 'Hosting Control Panel', 'string', 'Website name'),
('default_php_version', '7.4', 'string', 'Default PHP version for new domains'),
('enable_ssl_auto', 'true', 'boolean', 'Enable automatic SSL certificates'),
('max_upload_size', '104857600', 'number', 'Maximum upload size in bytes (100MB)'),
('backup_retention_days', '30', 'number', 'Number of days to keep backups'),
('enable_file_manager', 'true', 'boolean', 'Enable file manager feature'),
('enable_terminal', 'false', 'boolean', 'Enable terminal access for users');

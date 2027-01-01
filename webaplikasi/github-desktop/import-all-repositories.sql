-- Import All Repositories: incremental import and audit schema
-- Run in the File Manager database using phpMyAdmin.
CREATE TABLE IF NOT EXISTS repository_import_jobs (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  requested_by VARCHAR(190) NOT NULL,
  status ENUM('queued','running','completed','completed_with_warnings','failed') NOT NULL DEFAULT 'queued',
  total_repositories INT UNSIGNED NOT NULL DEFAULT 0,
  completed_repositories INT UNSIGNED NOT NULL DEFAULT 0,
  failed_repositories INT UNSIGNED NOT NULL DEFAULT 0,
  imported_files BIGINT UNSIGNED NOT NULL DEFAULT 0,
  skipped_files BIGINT UNSIGNED NOT NULL DEFAULT 0,
  secret_files BIGINT UNSIGNED NOT NULL DEFAULT 0,
  error_message TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_import_job_status (status, updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS repository_import_items (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  job_id BIGINT UNSIGNED NOT NULL,
  repository_id BIGINT UNSIGNED NOT NULL,
  repository_full_name VARCHAR(255) NOT NULL,
  visibility ENUM('public','private','internal') NOT NULL DEFAULT 'private',
  source_branch VARCHAR(255) NULL,
  source_sha CHAR(40) NULL,
  status ENUM('queued','scanning','importing','completed','completed_with_warnings','failed') NOT NULL DEFAULT 'queued',
  tree_json LONGTEXT NULL,
  next_index INT UNSIGNED NOT NULL DEFAULT 0,
  total_files INT UNSIGNED NOT NULL DEFAULT 0,
  imported_files INT UNSIGNED NOT NULL DEFAULT 0,
  skipped_files INT UNSIGNED NOT NULL DEFAULT 0,
  secret_files INT UNSIGNED NOT NULL DEFAULT 0,
  error_message TEXT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_job_repository (job_id, repository_id),
  INDEX idx_import_item_queue (job_id, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS repository_import_log (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  job_id BIGINT UNSIGNED NOT NULL,
  repository_full_name VARCHAR(255) NOT NULL,
  file_path TEXT NULL,
  event_type ENUM('repository_started','file_imported','file_skipped','secret_detected','repository_completed','error') NOT NULL,
  message TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_import_log_job (job_id, id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

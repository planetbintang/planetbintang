-- GitHub Desktop web app database schema
-- Import this file in phpMyAdmin into the database selected for /webaplikasi.
CREATE TABLE IF NOT EXISTS github_app_settings (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE,
  setting_value TEXT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS github_repositories (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  github_repo_id BIGINT UNSIGNED NOT NULL UNIQUE,
  full_name VARCHAR(255) NOT NULL,
  description TEXT NULL,
  default_branch VARCHAR(120) NULL,
  visibility VARCHAR(30) NULL,
  html_url VARCHAR(500) NOT NULL,
  is_private TINYINT(1) NOT NULL DEFAULT 0,
  synced_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_github_repo_name (full_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS github_branches (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  repository_full_name VARCHAR(255) NOT NULL,
  branch_name VARCHAR(255) NOT NULL,
  commit_sha CHAR(40) NOT NULL,
  synced_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_repo_branch (repository_full_name, branch_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS github_commits (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  repository_full_name VARCHAR(255) NOT NULL,
  commit_sha CHAR(40) NOT NULL,
  commit_message TEXT NOT NULL,
  author_name VARCHAR(255) NULL,
  committed_at DATETIME NULL,
  html_url VARCHAR(500) NULL,
  synced_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_repo_commit (repository_full_name, commit_sha)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

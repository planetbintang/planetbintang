-- Terapkan satu kali setelah database/skema_lengkap.sql.
CREATE TABLE IF NOT EXISTS akses_surel(
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 akun_surel_id BIGINT UNSIGNED NOT NULL,
 kata_sandi_hash VARCHAR(255) NOT NULL,
 maildir VARCHAR(500) NULL DEFAULT NULL,
 status ENUM('menunggu','aktif','nonaktif','gagal') NOT NULL DEFAULT 'menunggu',
 dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 diperbarui_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 UNIQUE KEY unik_akses_surel_akun(akun_surel_id),
 UNIQUE KEY unik_akses_surel_maildir(maildir),
 CONSTRAINT fk_akses_surel_akun FOREIGN KEY(akun_surel_id) REFERENCES akun_surel(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Terapkan satu kali setelah database/skema_lengkap.sql.
CREATE TABLE IF NOT EXISTS akses_ftp (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 akun_ftp_id BIGINT UNSIGNED NOT NULL,
 kata_sandi_hash VARCHAR(255) NOT NULL,
 direktori_akar VARCHAR(500) NULL,
 status ENUM('menunggu','aktif','nonaktif','gagal') NOT NULL DEFAULT 'menunggu',
 terakhir_masuk DATETIME NULL,
 dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 diperbarui_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 UNIQUE KEY unik_akses_ftp_akun(akun_ftp_id),
 CONSTRAINT fk_akses_ftp_akun FOREIGN KEY(akun_ftp_id) REFERENCES akun_ftp(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS daftar_izin_ip_ftp (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 akun_ftp_id BIGINT UNSIGNED NOT NULL,
 alamat_jaringan VARCHAR(64) NOT NULL,
 status ENUM('aktif','nonaktif') NOT NULL DEFAULT 'aktif',
 dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 INDEX indeks_izin_ip_ftp(akun_ftp_id,status),
 CONSTRAINT fk_izin_ip_ftp_akun FOREIGN KEY(akun_ftp_id) REFERENCES akun_ftp(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS catatan_sesi_ftp (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 akun_ftp_id BIGINT UNSIGNED NOT NULL,
 alamat_ip VARCHAR(45) NOT NULL,
 dimulai_pada DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 berakhir_pada DATETIME NULL,
 byte_unggah BIGINT UNSIGNED NOT NULL DEFAULT 0,
 byte_unduh BIGINT UNSIGNED NOT NULL DEFAULT 0,
 status ENUM('aktif','selesai','terputus') NOT NULL DEFAULT 'aktif',
 INDEX indeks_sesi_ftp_akun_waktu(akun_ftp_id,dimulai_pada),
 CONSTRAINT fk_sesi_ftp_akun FOREIGN KEY(akun_ftp_id) REFERENCES akun_ftp(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS catatan_audit_ftp (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 akun_ftp_id BIGINT UNSIGNED NOT NULL,
 tindakan VARCHAR(80) NOT NULL,
 objek VARCHAR(500) NULL,
 alamat_ip VARCHAR(45) NULL,
 rincian JSON NULL,
 dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 INDEX indeks_audit_ftp_akun_waktu(akun_ftp_id,dibuat_pada),
 CONSTRAINT fk_audit_ftp_akun FOREIGN KEY(akun_ftp_id) REFERENCES akun_ftp(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

ALTER TABLE akun_ftp
 ADD COLUMN IF NOT EXISTS kata_sandi_hash VARCHAR(255) NULL,
 ADD COLUMN IF NOT EXISTS uid INT UNSIGNED NOT NULL DEFAULT 10000,
 ADD COLUMN IF NOT EXISTS gid INT UNSIGNED NOT NULL DEFAULT 10000,
 ADD COLUMN IF NOT EXISTS shell VARCHAR(120) NOT NULL DEFAULT '/usr/sbin/nologin';

-- Ukuran kolom jaringan disimpan sebagai teks agar kompatibel dengan IPv4/IPv6 CIDR.
ALTER TABLE daftar_izin_ip_ftp MODIFY alamat_jaringan VARCHAR(64) NOT NULL;

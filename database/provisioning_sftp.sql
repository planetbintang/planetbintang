-- Terapkan setelah database/provisioning_ftp.sql.
CREATE TABLE IF NOT EXISTS akses_sftp (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 akun_ftp_id BIGINT UNSIGNED NOT NULL,
 sidik_jari_kunci VARCHAR(128) NOT NULL,
 kunci_publik_ssh TEXT NOT NULL,
 nama_pengguna_sistem VARCHAR(32) NOT NULL,
 direktori_chroot VARCHAR(500) NULL,
 status ENUM('menunggu','aktif','nonaktif','gagal') NOT NULL DEFAULT 'menunggu',
 dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 diperbarui_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 UNIQUE KEY unik_sftp_akun(akun_ftp_id),
 UNIQUE KEY unik_sftp_pengguna_sistem(nama_pengguna_sistem),
 CONSTRAINT fk_sftp_akun_ftp FOREIGN KEY(akun_ftp_id) REFERENCES akun_ftp(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS riwayat_kunci_sftp (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 akses_sftp_id BIGINT UNSIGNED NOT NULL,
 sidik_jari_kunci VARCHAR(128) NOT NULL,
 tindakan ENUM('ditambahkan','dicabut') NOT NULL,
 dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 INDEX indeks_riwayat_sftp(akses_sftp_id,dibuat_pada),
 CONSTRAINT fk_riwayat_sftp_akses FOREIGN KEY(akses_sftp_id) REFERENCES akses_sftp(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

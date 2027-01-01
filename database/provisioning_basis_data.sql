-- Terapkan satu kali setelah skema lengkap dan ekstensi panel.
CREATE TABLE IF NOT EXISTS akses_basis_data(
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 basis_data_id BIGINT UNSIGNED NOT NULL,
 nama_peladen VARCHAR(253) NOT NULL,
 nama_basis_data VARCHAR(64) NOT NULL,
 nama_pengguna VARCHAR(32) NOT NULL,
 sandi_terenkripsi TEXT NOT NULL,
 status ENUM('aktif','nonaktif','gagal') NOT NULL DEFAULT 'aktif',
 dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 diperbarui_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 UNIQUE KEY unik_akses_basis_data(basis_data_id),
 UNIQUE KEY unik_nama_basis_data(nama_basis_data),
 FOREIGN KEY(basis_data_id) REFERENCES basis_data(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Perlu dijalankan setelah database/skema_lengkap.sql.
CREATE TABLE IF NOT EXISTS peladen_panel(
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 nama VARCHAR(120) NOT NULL,
 alamat VARCHAR(253) NOT NULL,
 jenis ENUM('linux','dns','surel','basis_data','penyimpanan') NOT NULL,
 port SMALLINT UNSIGNED NOT NULL DEFAULT 22,
 status ENUM('belum_terhubung','aktif','gangguan','nonaktif') NOT NULL DEFAULT 'belum_terhubung',
 sidik_jari VARCHAR(128) NULL,
 dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 diperbarui_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 UNIQUE KEY unik_peladen_alamat_jenis(alamat,jenis)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE IF NOT EXISTS sesi_login(
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 pengguna_id BIGINT UNSIGNED NOT NULL,
 pengenal_sesi_hash CHAR(64) NOT NULL,
 alamat_ip VARCHAR(45) NULL,
 agen_pengguna VARCHAR(500) NULL,
 terakhir_aktif DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 berakhir_pada DATETIME NULL,
 dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 UNIQUE KEY unik_sesi_hash(pengenal_sesi_hash),
 INDEX indeks_sesi_pengguna(pengguna_id,berakhir_pada),
 FOREIGN KEY(pengguna_id) REFERENCES pengguna(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE IF NOT EXISTS pembatasan_gagal_masuk(
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 identitas_hash CHAR(64) NOT NULL,
 jumlah_gagal SMALLINT UNSIGNED NOT NULL DEFAULT 0,
 diblokir_sampai DATETIME NULL,
 diperbarui_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 UNIQUE KEY unik_identitas_hash(identitas_hash)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE IF NOT EXISTS kunci_api_panel(
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 pengguna_id BIGINT UNSIGNED NOT NULL,
 nama VARCHAR(100) NOT NULL,
 rahasia_hash CHAR(64) NOT NULL,
 izin JSON NOT NULL,
 terakhir_dipakai DATETIME NULL,
 kedaluwarsa_pada DATETIME NULL,
 dicabut_pada DATETIME NULL,
 dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 INDEX indeks_kunci_pengguna(pengguna_id),
 FOREIGN KEY(pengguna_id) REFERENCES pengguna(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE IF NOT EXISTS penggunaan_sumber_daya(
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 akun_hosting_id BIGINT UNSIGNED NOT NULL,
 ukuran_disk BIGINT UNSIGNED NOT NULL DEFAULT 0,
 lalu_lintas BIGINT UNSIGNED NOT NULL DEFAULT 0,
 cpu_persen DECIMAL(6,2) NOT NULL DEFAULT 0,
 memori_bita BIGINT UNSIGNED NOT NULL DEFAULT 0,
 tercatat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 INDEX indeks_penggunaan_akun_waktu(akun_hosting_id,tercatat_pada),
 FOREIGN KEY(akun_hosting_id) REFERENCES akun_hosting(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE IF NOT EXISTS pengaturan_layanan(
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 nama VARCHAR(120) NOT NULL UNIQUE,
 nilai JSON NULL,
 rahasia BOOLEAN NOT NULL DEFAULT FALSE,
 diperbarui_oleh BIGINT UNSIGNED NULL,
 diperbarui_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 FOREIGN KEY(diperbarui_oleh) REFERENCES pengguna(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

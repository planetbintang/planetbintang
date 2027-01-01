-- Struktur basis data inti.aiuone
-- Impor melalui phpMyAdmin pada peladen MySQL atau MariaDB.
CREATE DATABASE IF NOT EXISTS inti_aiuone CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE inti_aiuone;

CREATE TABLE IF NOT EXISTS pengguna (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 nama_lengkap VARCHAR(150) NOT NULL,
 alamat_surel VARCHAR(190) NOT NULL UNIQUE,
 kata_sandi VARCHAR(255) NOT NULL,
 peran ENUM('pembaca','redaktur','administrator') NOT NULL DEFAULT 'pembaca',
 status_akun ENUM('aktif','ditangguhkan') NOT NULL DEFAULT 'aktif',
 dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 diperbarui_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS kategori (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 nama VARCHAR(100) NOT NULL UNIQUE,
 alamat_ringkas VARCHAR(120) NOT NULL UNIQUE,
 keterangan TEXT NULL,
 dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS berita (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 pengguna_id BIGINT UNSIGNED NOT NULL,
 kategori_id BIGINT UNSIGNED NOT NULL,
 judul VARCHAR(220) NOT NULL,
 alamat_ringkas VARCHAR(240) NOT NULL UNIQUE,
 ringkasan TEXT NOT NULL,
 isi LONGTEXT NOT NULL,
 gambar VARCHAR(255) NULL,
 status_terbit ENUM('draf','menunggu','terbit','arsip') NOT NULL DEFAULT 'draf',
 diterbitkan_pada DATETIME NULL,
 dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 diperbarui_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 CONSTRAINT fk_berita_pengguna FOREIGN KEY (pengguna_id) REFERENCES pengguna(id),
 CONSTRAINT fk_berita_kategori FOREIGN KEY (kategori_id) REFERENCES kategori(id),
 INDEX indeks_status_tanggal (status_terbit, diterbitkan_pada),
 FULLTEXT INDEX indeks_cari_berita (judul, ringkasan, isi)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS langganan (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 alamat_surel VARCHAR(190) NOT NULL UNIQUE,
 status ENUM('aktif','berhenti') NOT NULL DEFAULT 'aktif',
 dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT IGNORE INTO kategori (nama, alamat_ringkas, keterangan) VALUES
('Nasional','nasional','Berita dalam negeri'),
('Internasional','internasional','Berita dunia'),
('Politik','politik','Kebijakan dan politik'),
('Ekonomi','ekonomi','Ekonomi dan bisnis'),
('Pendidikan','pendidikan','Pendidikan dan pengetahuan'),
('Teknologi','teknologi','Teknologi dan inovasi'),
('Opini','opini','Gagasan dan pandangan');

-- Arsip berita sindikasi yang dikumpulkan berkala.
CREATE TABLE IF NOT EXISTS berita_sindikasi (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 sidik_tautan CHAR(64) NOT NULL UNIQUE,
 sumber VARCHAR(120) NOT NULL,
 judul VARCHAR(500) NOT NULL,
 ringkasan TEXT NULL,
 tautan VARCHAR(2048) NOT NULL,
 kategori_sumber VARCHAR(160) NULL,
 waktu_terbit DATETIME NULL,
 dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 diperbarui_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX indeks_sumber_waktu (sumber, waktu_terbit),
 INDEX indeks_waktu_arsip (waktu_terbit, id),
 FULLTEXT INDEX indeks_cari_sindikasi (judul, ringkasan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Penyimpanan permanen pembacaan, suka, komentar, dan bagikan.
CREATE TABLE IF NOT EXISTS berita_pembacaan (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 berita_id BIGINT UNSIGNED NOT NULL,
 sidik_pembaca CHAR(64) NOT NULL,
 dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE KEY unik_pembaca_berita (berita_id,sidik_pembaca),
 INDEX indeks_pembacaan_berita (berita_id),
 CONSTRAINT fk_pembacaan_berita FOREIGN KEY (berita_id) REFERENCES berita(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS berita_suka (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 berita_id BIGINT UNSIGNED NOT NULL,
 pengguna_id BIGINT UNSIGNED NOT NULL,
 dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE KEY unik_suka_pengguna (berita_id,pengguna_id),
 INDEX indeks_suka_berita (berita_id),
 CONSTRAINT fk_suka_berita FOREIGN KEY (berita_id) REFERENCES berita(id) ON DELETE CASCADE,
 CONSTRAINT fk_suka_pengguna FOREIGN KEY (pengguna_id) REFERENCES pengguna(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS berita_komentar (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 berita_id BIGINT UNSIGNED NOT NULL,
 pengguna_id BIGINT UNSIGNED NOT NULL,
 isi TEXT NOT NULL,
 status ENUM('tampil','ditinjau','disembunyikan') NOT NULL DEFAULT 'tampil',
 dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 INDEX indeks_komentar_berita (berita_id,status,dibuat_pada),
 CONSTRAINT fk_komentar_berita FOREIGN KEY (berita_id) REFERENCES berita(id) ON DELETE CASCADE,
 CONSTRAINT fk_komentar_pengguna FOREIGN KEY (pengguna_id) REFERENCES pengguna(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS berita_statistik (
 berita_id BIGINT UNSIGNED PRIMARY KEY,
 jumlah_bagikan BIGINT UNSIGNED NOT NULL DEFAULT 0,
 diperbarui_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 CONSTRAINT fk_statistik_berita FOREIGN KEY (berita_id) REFERENCES berita(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

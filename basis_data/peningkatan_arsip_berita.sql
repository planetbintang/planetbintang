USE inti_aiuone;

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

USE inti_aiuone;
ALTER TABLE berita MODIFY status_terbit ENUM('draf','menunggu','terbit','arsip') NOT NULL DEFAULT 'draf';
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

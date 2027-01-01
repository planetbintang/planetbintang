-- PlanetBintang .L | Berkas 0255 | audit penerima
CREATE TABLE IF NOT EXISTS audit_penerima (id INTEGER PRIMARY KEY, nama VARCHAR(160) NOT NULL, status VARCHAR(32) DEFAULT 'siap');

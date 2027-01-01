-- PB PELADEN MANDIRI √
-- Jalankan secara manual pada PostgreSQL milik peladen.
-- Token sesi disimpan sebagai SHA-256, bukan token mentah.

CREATE TABLE IF NOT EXISTS pb_sesi (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    token_hash CHAR(64) NOT NULL UNIQUE,
    pemilik_id VARCHAR(32) NOT NULL,
    github_login VARCHAR(80) NOT NULL,
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    berlaku_hingga TIMESTAMPTZ NOT NULL,
    CONSTRAINT pb_sesi_masa_berlaku CHECK (berlaku_hingga > dibuat_pada)
);

CREATE INDEX IF NOT EXISTS pb_sesi_berlaku_idx
    ON pb_sesi (berlaku_hingga);

CREATE INDEX IF NOT EXISTS pb_sesi_pemilik_idx
    ON pb_sesi (pemilik_id, github_login);

CREATE TABLE IF NOT EXISTS pb_catatan_keamanan (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    peristiwa VARCHAR(100) NOT NULL,
    identitas VARCHAR(120),
    alamat_jaringan_hash CHAR(64),
    dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS pb_catatan_keamanan_waktu_idx
    ON pb_catatan_keamanan (dibuat_pada);

-- Pembersihan sesi kedaluwarsa dijalankan melalui pemeliharaan terjadwal
-- pada mesin peladen, bukan GitHub Actions atau GitHub Workflows.
DELETE FROM pb_sesi WHERE berlaku_hingga <= NOW();

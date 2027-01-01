-- File: database.sql
-- Script SQL untuk membuat database dan tabel pengguna

-- Buat database
CREATE DATABASE IF NOT EXISTS db_pengguna;

-- Gunakan database
USE db_pengguna;

-- Buat tabel pengguna
CREATE TABLE IF NOT EXISTS pengguna (
    id INT(11) AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telepon VARCHAR(20),
    tanggal_dibuat TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Contoh data awal (opsional)
INSERT INTO pengguna (nama, email, telepon) VALUES 
('Ahmad Santoso', 'ahmad@example.com', '08123456789'),
('Budi Pratama', 'budi@example.com', '08123456788'),
('Citra Dewi', 'citra@example.com', '08123456787');

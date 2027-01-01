<?php
// Konfigurasi Database - Mode SQLite (tidak perlu MySQL/MariaDB server)
// File ini berisi pengaturan koneksi ke database

define('DB_TYPE', 'sqlite');
define('DB_FILE', __DIR__ . '/jenisprotokol.db');

// Membuat koneksi ke database
function getDbConnection() {
    try {
        $conn = new PDO('sqlite:' . DB_FILE);
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        return $conn;
    } catch (PDOException $e) {
        die("Koneksi gagal: " . $e->getMessage());
    }
}

// Fungsi untuk membuat database dan tabel jika belum ada
function initializeDatabase() {
    try {
        $conn = new PDO('sqlite:' . DB_FILE);
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        // Buat tabel users jika belum ada
        $sql = "CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nama TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )";
        
        $conn->exec($sql);
        
        // Cek apakah sudah ada data
        $stmt = $conn->query("SELECT COUNT(*) as count FROM users");
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($row['count'] == 0) {
            // Insert data dummy
            $conn->exec("INSERT INTO users (nama, email) VALUES ('Admin Jenis', 'admin@jenis.com')");
            $conn->exec("INSERT INTO users (nama, email) VALUES ('User Demo', 'user@jenis.com')");
        }
        
        return true;
    } catch (PDOException $e) {
        die("Error membuat database: " . $e->getMessage());
    }
}
?>

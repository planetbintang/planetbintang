<?php
// File: koneksi.php
// Konfigurasi database MySQL

$host = "localhost";
$username = "root";
$password = "";
$database = "db_pengguna";

// Membuat koneksi
$conn = mysqli_connect($host, $username, $password, $database);

// Cek koneksi
if (!$conn) {
    die("Koneksi gagal: " . mysqli_connect_error());
}

// Set charset ke UTF-8
mysqli_set_charset($conn, "utf8");
?>

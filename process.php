<?php
// File untuk memproses form submission
require_once 'config.php';

// Inisialisasi database
initializeDatabase();

$message = '';
$messageType = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['submit'])) {
    // Sanitasi input
    $nama = htmlspecialchars(trim($_POST['nama']));
    $email = filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL);
    
    // Validasi
    if (empty($nama) || empty($email)) {
        $message = 'Harap isi semua field!';
        $messageType = 'error';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $message = 'Format email tidak valid!';
        $messageType = 'error';
    } else {
        try {
            // Koneksi ke database
            $conn = getDbConnection();
            
            // Prepared statement untuk mencegah SQL injection
            $stmt = $conn->prepare("INSERT INTO users (nama, email) VALUES (:nama, :email)");
            $stmt->bindParam(':nama', $nama, PDO::PARAM_STR);
            $stmt->bindParam(':email', $email, PDO::PARAM_STR);
            
            if ($stmt->execute()) {
                $message = 'Data berhasil disimpan!';
                $messageType = 'success';
            } else {
                $errorInfo = $stmt->errorInfo();
                if (strpos($errorInfo[1], 'UNIQUE') !== false) {
                    $message = 'Email sudah terdaftar!';
                } else {
                    $message = 'Terjadi kesalahan: ' . $errorInfo[2];
                }
                $messageType = 'error';
            }
        } catch (PDOException $e) {
            $message = 'Error: ' . $e->getMessage();
            $messageType = 'error';
        }
    }
}

// Redirect kembali ke index dengan pesan
header('Location: index.php?msg=' . urlencode($message) . '&type=' . $messageType);
exit();
?>

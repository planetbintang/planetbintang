<?php
// File untuk menampilkan data dari database
require_once 'config.php';

// Inisialisasi database
initializeDatabase();

// Koneksi ke database
$conn = getDbConnection();

try {
    // Query untuk mengambil semua data users
    $sql = "SELECT id, nama, email, created_at FROM users ORDER BY created_at DESC";
    $stmt = $conn->query($sql);
    $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($results) > 0) {
        echo '<div class="data-list">';
        // Tampilkan setiap baris data
        foreach ($results as $row) {
            echo '<div class="data-item">';
            echo '<p><strong>ID:</strong> ' . htmlspecialchars($row["id"]) . '</p>';
            echo '<p><strong>Nama:</strong> ' . htmlspecialchars($row["nama"]) . '</p>';
            echo '<p><strong>Email:</strong> ' . htmlspecialchars($row["email"]) . '</p>';
            echo '<p><strong>Tanggal:</strong> ' . htmlspecialchars($row["created_at"]) . '</p>';
            echo '</div>';
        }
        echo '</div>';
    } else {
        echo '<p>Belum ada data yang tersimpan.</p>';
    }
} catch (PDOException $e) {
    echo '<p>Error: ' . htmlspecialchars($e->getMessage()) . '</p>';
}
?>

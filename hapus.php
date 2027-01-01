<?php
// File: hapus.php
// Menghapus pengguna berdasarkan ID

include 'koneksi.php';

if (isset($_GET['id'])) {
    $id = $_GET['id'];
    
    $query = "DELETE FROM pengguna WHERE id = $id";
    
    if (mysqli_query($conn, $query)) {
        header("Location: index.html?status=dihapus");
    } else {
        echo "Error menghapus data: " . mysqli_error($conn);
    }
}

mysqli_close($conn);
?>

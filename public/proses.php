<?php
// File: proses.php
// Memproses form tambah dan edit pengguna

include 'koneksi.php';

if (isset($_POST['aksi'])) {
    $aksi = $_POST['aksi'];
    
    if ($aksi == 'tambah') {
        // Tambah pengguna baru
        $nama = htmlspecialchars($_POST['nama']);
        $email = htmlspecialchars($_POST['email']);
        $telepon = htmlspecialchars($_POST['telepon']);
        
        $query = "INSERT INTO pengguna (nama, email, telepon) VALUES ('$nama', '$email', '$telepon')";
        
        if (mysqli_query($conn, $query)) {
            header("Location: index.html?status=berhasil");
        } else {
            echo "Error: " . $query . "<br>" . mysqli_error($conn);
        }
    }
}

mysqli_close($conn);
?>

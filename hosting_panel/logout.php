<?php
/**
 * Logout Handler
 */
session_start();

require_once 'config.php';

// Log activity before logout
if (isset($_SESSION['user_id'])) {
    try {
        $log_stmt = $pdo->prepare("INSERT INTO activity_logs (user_id, action, description, ip_address) VALUES (?, 'logout', 'User logged out', ?)");
        $log_stmt->execute([$_SESSION['user_id'], $_SERVER['REMOTE_ADDR']]);
    } catch (PDOException $e) {
        // Ignore logging errors
    }
}

// Destroy session
session_unset();
session_destroy();

// Redirect to login page
header('Location: login.php');
exit;
?>

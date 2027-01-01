<?php
/**
 * Dashboard Stats API
 * Returns statistics for the dashboard
 */
session_start();
require_once '../config.php';

header('Content-Type: application/json');

// Check authentication
if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

$user_id = $_SESSION['user_id'];

try {
    // Get domain count
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM domains WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $domain_count = $stmt->fetch()['count'];

    // Get database count
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM databases WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $database_count = $stmt->fetch()['count'];

    // Get total disk usage
    $stmt = $pdo->prepare("SELECT SUM(disk_usage) as total FROM domains WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $result = $stmt->fetch();
    $total_disk_usage = $result['total'] ?? 0;

    // Get FTP accounts count
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM ftp_accounts WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $ftp_count = $stmt->fetch()['count'];

    // Get email accounts count
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM email_accounts WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $email_count = $stmt->fetch()['count'];

    // Get SSL certificates count
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM ssl_certificates sc 
                           JOIN domains d ON sc.domain_id = d.id 
                           WHERE d.user_id = ? AND sc.status = 'active'");
    $stmt->execute([$user_id]);
    $ssl_count = $stmt->fetch()['count'];

    // Get user quota info
    $stmt = $pdo->prepare("SELECT disk_quota, bandwidth_quota FROM users WHERE id = ?");
    $stmt->execute([$user_id]);
    $quota_info = $stmt->fetch();

    echo json_encode([
        'success' => true,
        'stats' => [
            'domain_count' => (int)$domain_count,
            'database_count' => (int)$database_count,
            'ftp_count' => (int)$ftp_count,
            'email_count' => (int)$email_count,
            'ssl_count' => (int)$ssl_count,
            'total_disk_usage' => (int)$total_disk_usage,
            'disk_quota' => (int)($quota_info['disk_quota'] ?? 0),
            'bandwidth_quota' => (int)($quota_info['bandwidth_quota'] ?? 0),
            'disk_usage_percentage' => $quota_info['disk_quota'] > 0 
                ? round(($total_disk_usage / $quota_info['disk_quota']) * 100, 2) 
                : 0
        ]
    ]);

} catch (PDOException $e) {
    error_log($e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Database error']);
}
?>

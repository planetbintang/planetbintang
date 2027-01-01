<?php
/**
 * Web Hosting Control Panel - Main Dashboard
 * Sistem Hosting Web Lengkap
 */

session_start();
require_once '../config.php';

// Cek autentikasi
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit;
}

$user_id = $_SESSION['user_id'];
$username = $_SESSION['username'];

// Ambil statistik user
$stmt = $pdo->prepare("SELECT 
    COUNT(DISTINCT d.id) as domain_count,
    COUNT(DISTINCT db.id) as database_count,
    SUM(d.disk_usage) as total_disk_usage
    FROM users u
    LEFT JOIN domains d ON u.id = d.user_id
    LEFT JOIN databases db ON u.id = db.user_id
    WHERE u.id = ?
    GROUP BY u.id");
$stmt->execute([$user_id]);
$stats = $stmt->fetch(PDO::FETCH_ASSOC) ?: [
    'domain_count' => 0,
    'database_count' => 0,
    'total_disk_usage' => 0
];

// Format disk usage
$disk_usage_formatted = formatBytes($stats['total_disk_usage'] ?? 0);

function formatBytes($bytes, $precision = 2) {
    $units = array('B', 'KB', 'MB', 'GB', 'TB');
    $bytes = max($bytes, 0);
    $pow = floor(($bytes ? log($bytes) : 0) / log(1024));
    $pow = min($pow, count($units) - 1);
    $bytes /= pow(1024, $pow);
    return round($bytes, $precision) . ' ' . $units[$pow];
}

$page_title = "Dashboard - Hosting Control Panel";
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($page_title) ?></title>
    <link rel="stylesheet" href="../assets/css/admin.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="dashboard">
    <?php include 'includes/header.php'; ?>
    
    <div class="container-fluid">
        <div class="row">
            <?php include 'includes/sidebar.php'; ?>
            
            <main class="col-md-9 ml-sm-auto px-4">
                <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                    <h1 class="h2">Dashboard</h1>
                    <div class="btn-toolbar mb-2 mb-md-0">
                        <button type="button" class="btn btn-sm btn-outline-secondary" onclick="location.reload()">
                            <i class="fas fa-sync"></i> Refresh
                        </button>
                    </div>
                </div>

                <!-- Statistik Cards -->
                <div class="row mb-4">
                    <div class="col-md-3">
                        <div class="card stats-card bg-primary text-white">
                            <div class="card-body">
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 class="card-title mb-0">Domains</h6>
                                        <h2 class="mb-0"><?= $stats['domain_count'] ?></h2>
                                    </div>
                                    <i class="fas fa-globe fa-3x opacity-50"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card stats-card bg-success text-white">
                            <div class="card-body">
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 class="card-title mb-0">Databases</h6>
                                        <h2 class="mb-0"><?= $stats['database_count'] ?></h2>
                                    </div>
                                    <i class="fas fa-database fa-3x opacity-50"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card stats-card bg-warning text-white">
                            <div class="card-body">
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 class="card-title mb-0">Disk Usage</h6>
                                        <h2 class="mb-0"><?= $disk_usage_formatted ?></h2>
                                    </div>
                                    <i class="fas fa-hdd fa-3x opacity-50"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card stats-card bg-info text-white">
                            <div class="card-body">
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 class="card-title mb-0">Status</h6>
                                        <h2 class="mb-0">Active</h2>
                                    </div>
                                    <i class="fas fa-check-circle fa-3x opacity-50"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Quick Actions -->
                <div class="card mb-4">
                    <div class="card-header">
                        <i class="fas fa-bolt"></i> Quick Actions
                    </div>
                    <div class="card-body">
                        <div class="row">
                            <div class="col-md-3 mb-3">
                                <a href="domains.php?action=add" class="btn btn-primary btn-block">
                                    <i class="fas fa-plus"></i> Add Domain
                                </a>
                            </div>
                            <div class="col-md-3 mb-3">
                                <a href="databases.php?action=add" class="btn btn-success btn-block">
                                    <i class="fas fa-plus"></i> Create Database
                                </a>
                            </div>
                            <div class="col-md-3 mb-3">
                                <a href="file_manager.php" class="btn btn-info btn-block">
                                    <i class="fas fa-folder"></i> File Manager
                                </a>
                            </div>
                            <div class="col-md-3 mb-3">
                                <a href="ftp_accounts.php" class="btn btn-secondary btn-block">
                                    <i class="fas fa-key"></i> FTP Accounts
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Recent Domains -->
                <div class="card mb-4">
                    <div class="card-header d-flex justify-content-between align-items-center">
                        <span><i class="fas fa-globe"></i> Recent Domains</span>
                        <a href="domains.php" class="btn btn-sm btn-outline-primary">View All</a>
                    </div>
                    <div class="card-body">
                        <?php
                        $stmt = $pdo->prepare("SELECT * FROM domains WHERE user_id = ? ORDER BY created_at DESC LIMIT 5");
                        $stmt->execute([$user_id]);
                        $recent_domains = $stmt->fetchAll(PDO::FETCH_ASSOC);
                        
                        if (count($recent_domains) > 0):
                        ?>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Domain Name</th>
                                        <th>Status</th>
                                        <th>Disk Usage</th>
                                        <th>Created</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <?php foreach ($recent_domains as $domain): ?>
                                    <tr>
                                        <td><?= htmlspecialchars($domain['domain_name']) ?></td>
                                        <td>
                                            <span class="badge badge-<?= $domain['status'] == 'active' ? 'success' : 'secondary' ?>">
                                                <?= ucfirst($domain['status']) ?>
                                            </span>
                                        </td>
                                        <td><?= formatBytes($domain['disk_usage'] ?? 0) ?></td>
                                        <td><?= date('d M Y', strtotime($domain['created_at'])) ?></td>
                                        <td>
                                            <a href="file_manager.php?domain=<?= $domain['id'] ?>" class="btn btn-sm btn-info" title="File Manager">
                                                <i class="fas fa-folder"></i>
                                            </a>
                                            <a href="domains.php?action=edit&id=<?= $domain['id'] ?>" class="btn btn-sm btn-warning" title="Edit">
                                                <i class="fas fa-edit"></i>
                                            </a>
                                        </td>
                                    </tr>
                                    <?php endforeach; ?>
                                </tbody>
                            </table>
                        </div>
                        <?php else: ?>
                        <p class="text-muted text-center">No domains yet. <a href="domains.php?action=add">Create your first domain!</a></p>
                        <?php endif; ?>
                    </div>
                </div>

                <!-- Server Status -->
                <div class="card">
                    <div class="card-header">
                        <i class="fas fa-server"></i> Server Status
                    </div>
                    <div class="card-body">
                        <div class="row">
                            <div class="col-md-4">
                                <div class="progress mb-3">
                                    <div class="progress-bar bg-success" role="progressbar" style="width: 75%">
                                        CPU Usage: 75%
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="progress mb-3">
                                    <div class="progress-bar bg-info" role="progressbar" style="width: 60%">
                                        Memory: 60%
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="progress mb-3">
                                    <div class="progress-bar bg-warning" role="progressbar" style="width: 45%">
                                        Storage: 45%
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>

    <script src="../assets/js/dashboard.js"></script>
</body>
</html>

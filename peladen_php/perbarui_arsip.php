<?php
declare(strict_types=1);

/*
 * Jalankan hanya melalui penjadwal tugas peladen (CLI).
 * Jadwalkan setiap lima menit untuk mengumpulkan RSS tanpa menunggu pengunjung.
 */
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
$_GET['tindakan'] = 'sindikasi';
$_SERVER['REQUEST_METHOD'] = 'GET';
require __DIR__ . '/api.php';

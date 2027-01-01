<?php
// API Endpoint for Disk Cleaner
header('Content-Type: application/json');

$response = [
    'feature' => 'Disk Cleaner',
    'category' => 'Filesystem',
    'status' => 'active',
    'timestamp' => date('Y-m-d H:i:s'),
    'data' => [
        'version' => '1.0.0',
        'php_version' => phpversion()
    ]
];

echo json_encode($response, JSON_PRETTY_PRINT);
?>

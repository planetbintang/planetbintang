<?php
// API Endpoint for TCP/IP Stack
header('Content-Type: application/json');

$response = [
    'feature' => 'TCP/IP Stack',
    'category' => 'Network',
    'status' => 'active',
    'timestamp' => date('Y-m-d H:i:s'),
    'data' => [
        'version' => '1.0.0',
        'php_version' => phpversion()
    ]
];

echo json_encode($response, JSON_PRETTY_PRINT);
?>

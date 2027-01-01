<?php
// API Endpoint for Service Manager
header('Content-Type: application/json');

$response = [
    'feature' => 'Service Manager',
    'category' => 'System',
    'status' => 'active',
    'timestamp' => date('Y-m-d H:i:s'),
    'data' => [
        'version' => '1.0.0',
        'php_version' => phpversion()
    ]
];

echo json_encode($response, JSON_PRETTY_PRINT);
?>

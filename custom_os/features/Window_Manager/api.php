<?php
// API Endpoint for Window Manager
header('Content-Type: application/json');

$response = [
    'feature' => 'Window Manager',
    'category' => 'UX',
    'status' => 'active',
    'timestamp' => date('Y-m-d H:i:s'),
    'data' => [
        'version' => '1.0.0',
        'php_version' => phpversion()
    ]
];

echo json_encode($response, JSON_PRETTY_PRINT);
?>

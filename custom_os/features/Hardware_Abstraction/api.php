<?php
// API Endpoint for Hardware Abstraction
header('Content-Type: application/json');

$response = [
    'feature' => 'Hardware Abstraction',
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

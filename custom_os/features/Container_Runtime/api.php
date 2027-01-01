<?php
// API Endpoint for Container Runtime
header('Content-Type: application/json');

$response = [
    'feature' => 'Container Runtime',
    'category' => 'DevOps',
    'status' => 'active',
    'timestamp' => date('Y-m-d H:i:s'),
    'data' => [
        'version' => '1.0.0',
        'php_version' => phpversion()
    ]
];

echo json_encode($response, JSON_PRETTY_PRINT);
?>

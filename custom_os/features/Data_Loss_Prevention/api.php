<?php
// API Endpoint for Data Loss Prevention
header('Content-Type: application/json');

$response = [
    'feature' => 'Data Loss Prevention',
    'category' => 'Security',
    'status' => 'active',
    'timestamp' => date('Y-m-d H:i:s'),
    'data' => [
        'version' => '1.0.0',
        'php_version' => phpversion()
    ]
];

echo json_encode($response, JSON_PRETTY_PRINT);
?>

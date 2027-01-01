<?php
// API Endpoint for Packet Sniffer
header('Content-Type: application/json');

$response = [
    'feature' => 'Packet Sniffer',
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

<?php
// API Endpoint for Task Scheduler
header('Content-Type: application/json');

$response = [
    'feature' => 'Task Scheduler',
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

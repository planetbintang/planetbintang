<?php
/**
 * Bootstrap - Autoloader dan inisialisasi sistem
 */

// Define base paths
define('BASE_PATH', __DIR__);
define('PUBLIC_PATH', BASE_PATH);

// Autoloader
spl_autoload_register(function ($class) {
    $file = BASE_PATH . '/' . strtolower($class) . '.php';
    if (file_exists($file)) {
        require_once $file;
    }
});

// Load core components
require_once BASE_PATH . '/config.php';
require_once BASE_PATH . '/logger.php';
require_once BASE_PATH . '/security.php';

// Initialize system
$config = new ConfigManager();
$logger = new SystemLogger();

$logger->info('System initialized');
$logger->info('Base path: ' . BASE_PATH);
$logger->info('Public path: ' . PUBLIC_PATH);

return [
    'config' => $config,
    'logger' => $logger,
    'base_path' => BASE_PATH,
    'public_path' => PUBLIC_PATH
];

?>

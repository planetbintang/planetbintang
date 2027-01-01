<?php
/**
 * Index Controller - Main controller for directory management
 */

require_once 'config.php';
require_once 'logger.php';

class IndexController {
    private $config;
    private $logger;
    
    public function __construct() {
        $this->config = new ConfigManager();
        $this->logger = new SystemLogger();
    }
    
    public function handleRequest($action) {
        $this->logger->info("Handling action: $action");
        
        switch ($action) {
            case 'list':
                return $this->listDirectory();
            case 'info':
                return $this->getInfo();
            default:
                return ['error' => 'Invalid action'];
        }
    }
    
    private function listDirectory() {
        return scandir(__DIR__);
    }
    
    private function getInfo() {
        return [
            'version' => $this->config->get('system_version'),
            'public_dir' => $this->config->get('public_dir')
        ];
    }
}

?>

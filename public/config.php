<?php
/**
 * Config Manager - System configuration
 */

class ConfigManager {
    private $config = [];
    
    public function __construct() {
        $this->config = [
            'base_dir' => '.',
            'public_dir' => '/public/',
            'max_file_size' => 10485760,
            'allowed_extensions' => ['php', 'html', 'css', 'js', 'sql', 'md', 'txt'],
            'system_version' => '1.0.0'
        ];
    }
    
    public function get($key) {
        return isset($this->config[$key]) ? $this->config[$key] : null;
    }
    
    public function set($key, $value) {
        $this->config[$key] = $value;
    }
    
    public function getAll() {
        return $this->config;
    }
}

?>

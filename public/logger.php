<?php
/**
 * Logger - System logging functionality
 */

class SystemLogger {
    private $logFile;
    
    public function __construct() {
        $this->logFile = __DIR__ . '/system.log';
    }
    
    public function log($message, $level = 'INFO') {
        $timestamp = date('Y-m-d H:i:s');
        $logEntry = "[$timestamp] [$level] $message\n";
        file_put_contents($this->logFile, $logEntry, FILE_APPEND);
    }
    
    public function info($message) {
        $this->log($message, 'INFO');
    }
    
    public function error($message) {
        $this->log($message, 'ERROR');
    }
    
    public function warning($message) {
        $this->log($message, 'WARNING');
    }
}

?>

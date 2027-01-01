<?php
/**
 * Security Manager - Handles security checks
 */

class SecurityManager {
    
    public function validatePath($path) {
        $realPath = realpath($path);
        $publicPath = realpath(__DIR__);
        
        if ($realPath === false) return false;
        
        return strpos($realPath, $publicPath) === 0;
    }
    
    public function sanitizeFilename($filename) {
        return preg_replace('/[^a-zA-Z0-9._-]/', '', $filename);
    }
    
    public function checkPermissions($path) {
        return [
            'readable' => is_readable($path),
            'writable' => is_writable($path),
            'executable' => is_executable($path)
        ];
    }
}

?>

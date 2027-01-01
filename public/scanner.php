<?php
/**
 * Directory Scanner - Scans directory structures
 */

class DirectoryScanner {
    
    public function scanDotDirectory($path = '.') {
        $result = [];
        $items = scandir($path);
        
        foreach ($items as $item) {
            if ($item === '.' || $item === '..') continue;
            
            $fullPath = rtrim($path, '/') . '/' . $item;
            $result[$item] = [
                'type' => is_dir($fullPath) ? 'directory' : 'file',
                'size' => is_file($fullPath) ? filesize($fullPath) : 0,
                'readable' => is_readable($fullPath),
                'writable' => is_writable($fullPath)
            ];
        }
        
        return $result;
    }
    
    public function scanSlashDirectory() {
        return $this->scanDotDirectory(__DIR__);
    }
}

?>

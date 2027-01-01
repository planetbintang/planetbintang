<?php
/**
 * File Manager - Handles '/' (root/public) directory system
 */

class FileManager {
    private $publicPath;
    
    public function __construct() {
        $this->publicPath = __DIR__;
    }
    
    public function getRootStructure() {
        return [
            'root' => '/',
            'public' => $this->publicPath,
            'separator' => DIRECTORY_SEPARATOR
        ];
    }
    
    public function scanPublicDirectory() {
        $files = [];
        $iterator = new RecursiveIteratorIterator(
            new RecursiveDirectoryIterator($this->publicPath)
        );
        
        foreach ($iterator as $file) {
            if ($file->isFile()) {
                $files[] = [
                    'name' => $file->getFilename(),
                    'path' => str_replace($this->publicPath, '', $file->getPathname()),
                    'size' => $file->getSize(),
                    'type' => pathinfo($file->getFilename(), PATHINFO_EXTENSION)
                ];
            }
        }
        
        return $files;
    }
}

?>

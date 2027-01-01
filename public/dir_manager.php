<?php
/**
 * Directory Manager - Main Entry Point
 * Manages the '.' (current directory) system
 */

class DirectoryManager {
    private $basePath;
    
    public function __construct($path = '.') {
        $this->basePath = realpath($path) ?: $path;
    }
    
    public function listContents() {
        $items = scandir($this->basePath);
        return array_values(array_filter($items, function($item) {
            return $item !== '.' && $item !== '..';
        }));
    }
    
    public function getDirectoryInfo() {
        return [
            'path' => $this->basePath,
            'permissions' => substr(sprintf('%o', fileperms($this->basePath)), -4),
            'owner' => fileowner($this->basePath),
            'created' => date('Y-m-d H:i:s', filectime($this->basePath)),
            'modified' => date('Y-m-d H:i:s', filemtime($this->basePath))
        ];
    }
}

?>

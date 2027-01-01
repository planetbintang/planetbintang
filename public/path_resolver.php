<?php
/**
 * Path Resolver - Resolves '.' and '/' paths
 */

class PathResolver {
    
    public function resolveCurrentDir($path = '.') {
        return realpath($path);
    }
    
    public function resolveRootPath() {
        return dirname(__DIR__);
    }
    
    public function normalizePath($path) {
        $parts = explode('/', trim($path, '/'));
        $stack = [];
        
        foreach ($parts as $part) {
            if ($part === '..') {
                array_pop($stack);
            } elseif ($part !== '' && $part !== '.') {
                $stack[] = $part;
            }
        }
        
        return '/' . implode('/', $stack);
    }
    
    public function isPublicPath($path) {
        $realPath = realpath($path);
        $publicPath = realpath(__DIR__);
        
        return strpos($realPath, $publicPath) === 0;
    }
}

?>

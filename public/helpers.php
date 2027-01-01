<?php
/**
 * Helper Functions - Fungsi bantuan untuk sistem direktori
 */

/**
 * Mendapatkan ukuran file dalam format human-readable
 */
function formatFileSize($bytes) {
    $units = ['B', 'KB', 'MB', 'GB'];
    $i = 0;
    
    while ($bytes >= 1024 && $i < count($units) - 1) {
        $bytes /= 1024;
        $i++;
    }
    
    return round($bytes, 2) . ' ' . $units[$i];
}

/**
 * Mendapatkan ikon berdasarkan ekstensi file
 */
function getFileIcon($filename) {
    $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    
    $icons = [
        'php' => '🐘',
        'html' => '🌐',
        'htm' => '🌐',
        'css' => '🎨',
        'js' => '📜',
        'sql' => '🗄️',
        'md' => '📝',
        'txt' => '📄',
        'json' => '📋',
        'xml' => '📑',
        'png' => '🖼️',
        'jpg' => '🖼️',
        'jpeg' => '🖼️',
        'gif' => '🖼️'
    ];
    
    return $icons[$ext] ?? '📄';
}

/**
 * Cek apakah path aman (dalam direktori public)
 */
function isSafePath($path) {
    $realPath = realpath($path);
    $publicPath = realpath(__DIR__);
    
    if ($realPath === false) return false;
    
    return strpos($realPath, $publicPath) === 0;
}

/**
 * Scan direktori dan kembalikan informasi
 */
function scanDirectory($path = '.') {
    $items = [];
    $scan = scandir($path);
    
    foreach ($scan as $item) {
        if ($item === '.' || $item === '..') continue;
        
        $fullPath = rtrim($path, '/') . '/' . $item;
        $items[] = [
            'name' => $item,
            'type' => is_dir($fullPath) ? 'dir' : 'file',
            'size' => is_file($fullPath) ? filesize($fullPath) : 0,
            'modified' => filemtime($fullPath)
        ];
    }
    
    return $items;
}

?>

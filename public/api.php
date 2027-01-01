<?php
/**
 * API Handler - RESTful API untuk manajemen direktori
 */

header('Content-Type: application/json');

require_once 'dir_manager.php';
require_once 'file_manager.php';

$action = $_GET['action'] ?? 'list';

switch ($action) {
    case 'list':
        $manager = new DirectoryManager('.');
        echo json_encode(['contents' => $manager->listContents()]);
        break;
        
    case 'info':
        $manager = new DirectoryManager('.');
        echo json_encode($manager->getDirectoryInfo());
        break;
        
    case 'scan':
        $scanner = new FileManager();
        echo json_encode(['files' => $scanner->scanPublicDirectory()]);
        break;
        
    case 'structure':
        $scanner = new FileManager();
        echo json_encode($scanner->getRootStructure());
        break;
        
    default:
        http_response_code(400);
        echo json_encode(['error' => 'Invalid action']);
}

?>

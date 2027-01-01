<?php
declare(strict_types=1);

/* Rahasia dan alamat layanan hanya diatur melalui variabel lingkungan hosting. */
if (!defined('INTI_AIUONE_API')) { http_response_code(404); exit; }
function atur_cors(): void
{
    $asal_diizinkan = trim((string)(getenv('PB_ALLOWED_ORIGIN') ?: ''));
    $asal_permintaan = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
    if ($asal_diizinkan !== '' && $asal_permintaan === $asal_diizinkan) {
        header('Access-Control-Allow-Origin: ' . $asal_diizinkan);
        header('Access-Control-Allow-Credentials: true');
        header('Vary: Origin');
    }
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, X-CSRF-Token');
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}
atur_cors();

function sambungan_basis_data(): PDO
{
    $hos = getenv('PB_DB_HOST') ?: '127.0.0.1';
    $nama = getenv('PB_DB_NAME') ?: 'inti_aiuone';
    $pengguna = getenv('PB_DB_USER') ?: '';
    $sandi = getenv('PB_DB_PASS') ?: '';
    if ($pengguna === '') {
        throw new RuntimeException('PB_DB_USER belum diatur pada hosting.');
    }
    $dsn = "mysql:host={$hos};dbname={$nama};charset=utf8mb4";
    return new PDO($dsn, $pengguna, $sandi, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
}

function keluaran_json(array $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function mulai_sesi_aman(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $aman = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off');
    $asalDiizinkan = trim((string)(getenv('PB_ALLOWED_ORIGIN') ?: ''));
    $lintasAsal = $asalDiizinkan !== '' && isset($_SERVER['HTTP_ORIGIN']) && $_SERVER['HTTP_ORIGIN'] === $asalDiizinkan;
    session_set_cookie_params([
        'httponly' => true,
        'secure' => $aman || $lintasAsal,
        'samesite' => $lintasAsal ? 'None' : 'Lax',
        'path' => '/',
    ]);
    session_start();
}

function data_masuk(): array
{
    $isi = file_get_contents('php://input');
    $data = json_decode($isi ?: '{}', true);
    return is_array($data) ? $data : [];
}

function wajib_masuk(): array
{
    if (empty($_SESSION['pengguna'])) {
        keluaran_json(['berhasil' => false, 'pesan' => 'Silakan masuk terlebih dahulu.'], 401);
    }
    return $_SESSION['pengguna'];
}

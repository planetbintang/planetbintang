<?php
declare(strict_types=1);

/**
 * Import All Repositories API.
 * Configure WEBAPLIKASI_ADMIN_TOKEN, GITHUB_TOKEN, DB_DSN, DB_USER, DB_PASSWORD,
 * and WEBAPLIKASI_IMPORT_ROOT on the PHP server. Never put tokens in this file.
 * WEBAPLIKASI_IMPORT_ROOT must be outside the public document root.
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $data): never {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}
function envv(string $key): string {
    $value = getenv($key);
    return is_string($value) ? trim($value) : '';
}
function db(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $dsn = envv('DB_DSN');
    if ($dsn === '') throw new RuntimeException('DB_DSN belum dikonfigurasi.');
    $pdo = new PDO($dsn, envv('DB_USER'), envv('DB_PASSWORD'), [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    return $pdo;
}
function github(string $path): array {
    $token = envv('GITHUB_TOKEN');
    if ($token === '') throw new RuntimeException('GITHUB_TOKEN belum dikonfigurasi di server.');
    $url = 'https://api.github.com' . $path;
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_TIMEOUT => 35,
        CURLOPT_HTTPHEADER => [
            'Accept: application/vnd.github+json',
            'Authorization: Bearer ' . $token,
            'X-GitHub-Api-Version: 2022-11-28',
            'User-Agent: PlanetBintang-Webaplikasi-Repository-Importer'
        ],
    ]);
    $body = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    curl_close($ch);
    if ($body === false || $error !== '') throw new RuntimeException('GitHub request gagal: ' . $error);
    $data = json_decode($body, true);
    if ($status < 200 || $status >= 300 || !is_array($data)) {
        throw new RuntimeException('GitHub API HTTP ' . $status . ': ' . substr((string)$body, 0, 500));
    }
    return $data;
}
function log_event(int $job, string $repo, string $event, ?string $path, string $message): void {
    $q = db()->prepare('INSERT INTO repository_import_log (job_id,repository_full_name,event_type,file_path,message) VALUES (?,?,?,?,?)');
    $q->execute([$job, $repo, $event, $path, $message]);
}
function safe_path(string $relative): ?string {
    $relative = str_replace('\\', '/', $relative);
    if ($relative === '' || str_starts_with($relative, '/') || preg_match('/(^|\/)\.\.?($|\/)/', $relative)) return null;
    if (preg_match('/[\x00-\x1F]/', $relative)) return null;
    return $relative;
}
function secret_reason(string $path, string $content): ?string {
    $base = strtolower(basename($path));
    if (in_array($base, ['.env','.env.local','.env.production','id_rsa','id_ed25519','credentials.json','secrets.json'], true)) return 'Nama file berpotensi menyimpan rahasia.';
    $checks = [
        '/-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/',
        '/gh[pousr]_[A-Za-z0-9_]{20,}/',
        '/AKIA[0-9A-Z]{16}/',
        '/(?i)(api[_-]?key|access[_-]?token|client[_-]?secret|password)\s*[:=]\s*[\'"][^\'"]{8,}[\'"]/',
        '/(?i)BEGIN PGP PRIVATE KEY BLOCK/',
    ];
    foreach ($checks as $pattern) if (preg_match($pattern, $content)) return 'Pola kredensial/secret terdeteksi; file tidak disalin.';
    return null;
}
function storage_root(): string {
    $root = rtrim(envv('WEBAPLIKASI_IMPORT_ROOT'), DIRECTORY_SEPARATOR);
    if ($root === '') throw new RuntimeException('WEBAPLIKASI_IMPORT_ROOT belum dikonfigurasi.');
    $doc = rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? ''), DIRECTORY_SEPARATOR);
    $realDoc = $doc !== '' ? realpath($doc) : false;
    $parent = dirname($root);
    if (!is_dir($parent) && !mkdir($parent, 0700, true) && !is_dir($parent)) throw new RuntimeException('Folder penyimpanan tidak dapat dibuat.');
    $realParent = realpath($parent);
    if ($realDoc && $realParent && str_starts_with($realParent . DIRECTORY_SEPARATOR, $realDoc . DIRECTORY_SEPARATOR)) {
        throw new RuntimeException('Lokasi impor wajib berada di luar public document root.');
    }
    if (!is_dir($root) && !mkdir($root, 0700, true) && !is_dir($root)) throw new RuntimeException('Folder penyimpanan tidak dapat dibuat.');
    $realRoot = realpath($root);
    if (!$realRoot) throw new RuntimeException('Lokasi penyimpanan tidak valid.');
    if ($realDoc && ($realRoot === $realDoc || str_starts_with($realRoot . DIRECTORY_SEPARATOR, $realDoc . DIRECTORY_SEPARATOR))) {
        throw new RuntimeException('Lokasi impor wajib berada di luar public document root.');
    }
    return $realRoot;
}
function finish_item(array $item, string $status): void {
    $q = db()->prepare('UPDATE repository_import_items SET status=? WHERE id=?');
    $q->execute([$status, $item['id']]);
    log_event((int)$item['job_id'], $item['repository_full_name'], 'repository_completed', null, 'Status: ' . $status);
}
try {
    $expected = envv('WEBAPLIKASI_ADMIN_TOKEN');
    $auth = (string)($_SERVER['HTTP_AUTHORIZATION'] ?? '');
    if ($expected === '' || !hash_equals($expected, preg_replace('/^Bearer\s+/i', '', $auth))) {
        respond(401, ['ok'=>false,'error'=>'Akses admin tidak sah.']);
    }
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405, ['ok'=>false,'error'=>'Gunakan POST.']);
    $input = json_decode((string)file_get_contents('php://input'), true) ?: [];
    $action = (string)($input['action'] ?? '');
    $pdo = db();

    if ($action === 'start') {
        $repos = [];
        for ($page = 1; $page <= 100; $page++) {
            $batch = github('/user/repos?per_page=100&page=' . $page . '&visibility=all&affiliation=owner%2Ccollaborator%2Corganization_member&sort=full_name');
            if (!$batch) break;
            foreach ($batch as $repo) if (is_array($repo) && isset($repo['id'],$repo['full_name'])) $repos[] = $repo;
            if (count($batch) < 100) break;
        }
        $pdo->beginTransaction();
        $q = $pdo->prepare('INSERT INTO repository_import_jobs (requested_by,status,total_repositories) VALUES (?,?,?)');
        $q->execute(['github-account', 'running', count($repos)]);
        $jobId = (int)$pdo->lastInsertId();
        $ins = $pdo->prepare('INSERT INTO repository_import_items (job_id,repository_id,repository_full_name,visibility,source_branch) VALUES (?,?,?,?,?)');
        foreach ($repos as $repo) {
            $visibility = ($repo['visibility'] ?? '') === 'public' ? 'public' : (($repo['visibility'] ?? '') === 'internal' ? 'internal' : 'private');
            $ins->execute([$jobId, (int)$repo['id'], $repo['full_name'], $visibility, $repo['default_branch'] ?? null]);
        }
        $pdo->commit();
        respond(200, ['ok'=>true,'job_id'=>$jobId,'repositories'=>count($repos),'message'=>'Daftar repositori tersimpan. Jalankan process berulang sampai selesai.']);
    }

    if ($action === 'process') {
        $jobId = (int)($input['job_id'] ?? 0);
        $limit = max(1, min(25, (int)($input['file_limit'] ?? 20)));
        $q = $pdo->prepare("SELECT * FROM repository_import_items WHERE job_id=? AND status IN ('queued','scanning','importing') ORDER BY id LIMIT 1");
        $q->execute([$jobId]);
        $item = $q->fetch();
        if (!$item) {
            $pdo->prepare("UPDATE repository_import_jobs SET status=CASE WHEN failed_repositories>0 OR secret_files>0 OR skipped_files>0 THEN 'completed_with_warnings' ELSE 'completed' END WHERE id=?")->execute([$jobId]);
            respond(200, ['ok'=>true,'done'=>true,'message'=>'Semua repositori telah diproses.']);
        }
        try {
            $tree = $item['tree_json'] ? json_decode($item['tree_json'], true) : null;
            if (!is_array($tree)) {
                $branch = rawurlencode((string)$item['source_branch']);
                $ref = github('/repos/' . $item['repository_full_name'] . '/commits/' . $branch);
                $sha = $ref['sha'] ?? '';
                if (!preg_match('/^[a-f0-9]{40}$/', $sha)) throw new RuntimeException('SHA branch tidak valid.');
                $treeData = github('/repos/' . $item['repository_full_name'] . '/git/trees/' . $sha . '?recursive=1');
                if (!empty($treeData['truncated'])) throw new RuntimeException('Git tree terpotong; repositori terlalu besar untuk satu pemindaian. Impor dihentikan agar tidak ada file yang terlewat.');
                $tree = array_values(array_filter($treeData['tree'] ?? [], fn($node) => ($node['type'] ?? '') === 'blob'));
                $pdo->prepare("UPDATE repository_import_items SET status='importing',source_sha=?,tree_json=?,total_files=? WHERE id=?")
                    ->execute([$sha, json_encode($tree), count($tree), $item['id']]);
                $item['source_sha'] = $sha; $item['tree_json'] = json_encode($tree); $item['total_files'] = count($tree); $item['next_index'] = 0;
                log_event($jobId, $item['repository_full_name'], 'repository_started', null, 'Tree ' . $sha . '; ' . count($tree) . ' file.');
            }
            $tree = json_decode((string)$item['tree_json'], true) ?: [];
            $index = (int)$item['next_index'];
            $root = storage_root();
            $visibility = $item['visibility'] === 'public' ? 'public' : 'private';
            $repoDir = $root . DIRECTORY_SEPARATOR . $visibility . DIRECTORY_SEPARATOR . $item['repository_full_name'];
            $processed = 0;
            while ($index < count($tree) && $processed < $limit) {
                $node = $tree[$index++];
                $processed++;
                $path = safe_path((string)($node['path'] ?? ''));
                $size = (int)($node['size'] ?? 0);
                if ($path === null || $size > 1000000) {
                    $pdo->prepare('UPDATE repository_import_items SET skipped_files=skipped_files+1 WHERE id=?')->execute([$item['id']]);
                    log_event($jobId,$item['repository_full_name'],'file_skipped',(string)($node['path'] ?? ''),'Path tidak aman atau ukuran melebihi 1 MB.');
                    continue;
                }
                $blob = github('/repos/' . $item['repository_full_name'] . '/git/blobs/' . ($node['sha'] ?? ''));
                if (($blob['encoding'] ?? '') !== 'base64') {
                    $pdo->prepare('UPDATE repository_import_items SET skipped_files=skipped_files+1 WHERE id=?')->execute([$item['id']]);
                    continue;
                }
                $content = base64_decode(preg_replace('/\s+/', '', (string)$blob['content']), true);
                if ($content === false) throw new RuntimeException('Blob base64 tidak valid: ' . $path);
                $reason = secret_reason($path, $content);
                if ($reason !== null) {
                    $pdo->prepare('UPDATE repository_import_items SET secret_files=secret_files+1,skipped_files=skipped_files+1 WHERE id=?')->execute([$item['id']]);
                    log_event($jobId,$item['repository_full_name'],'secret_detected',$path,$reason);
                    continue;
                }
                $destination = $repoDir . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $path);
                $dir = dirname($destination);
                if (!is_dir($dir) && !mkdir($dir, 0700, true) && !is_dir($dir)) throw new RuntimeException('Tidak dapat membuat folder: ' . $path);
                if (file_exists($destination)) {
                    $pdo->prepare('UPDATE repository_import_items SET skipped_files=skipped_files+1 WHERE id=?')->execute([$item['id']]);
                    log_event($jobId,$item['repository_full_name'],'file_skipped',$path,'File tujuan sudah ada; tidak ditimpa.');
                    continue;
                }
                if (file_put_contents($destination, $content, LOCK_EX) === false) throw new RuntimeException('Gagal menulis file: ' . $path);
                @chmod($destination, 0600);
                $pdo->prepare('UPDATE repository_import_items SET imported_files=imported_files+1 WHERE id=?')->execute([$item['id']]);
                log_event($jobId,$item['repository_full_name'],'file_imported',$path,'File berhasil disalin.');
            }
            $pdo->prepare('UPDATE repository_import_items SET next_index=? WHERE id=?')->execute([$index,$item['id']]);
            if ($index >= count($tree)) finish_item($item, ((int)$item['secret_files'] > 0 || (int)$item['skipped_files'] > 0) ? 'completed_with_warnings' : 'completed');
            $pdo->prepare("UPDATE repository_import_jobs j SET completed_repositories=(SELECT COUNT(*) FROM repository_import_items i WHERE i.job_id=j.id AND i.status IN ('completed','completed_with_warnings')), failed_repositories=(SELECT COUNT(*) FROM repository_import_items i WHERE i.job_id=j.id AND i.status='failed'), imported_files=(SELECT COALESCE(SUM(imported_files),0) FROM repository_import_items WHERE job_id=j.id), skipped_files=(SELECT COALESCE(SUM(skipped_files),0) FROM repository_import_items WHERE job_id=j.id), secret_files=(SELECT COALESCE(SUM(secret_files),0) FROM repository_import_items WHERE job_id=j.id) WHERE j.id=?")->execute([$jobId]);
            respond(200,['ok'=>true,'done'=>false,'repository'=>$item['repository_full_name'],'processed_this_batch'=>$processed,'next_index'=>$index,'total_files'=>count($tree)]);
        } catch (Throwable $e) {
            $pdo->prepare("UPDATE repository_import_items SET status='failed',error_message=? WHERE id=?")->execute([$e->getMessage(),$item['id']]);
            $pdo->prepare('UPDATE repository_import_jobs SET failed_repositories=failed_repositories+1 WHERE id=?')->execute([$jobId]);
            log_event($jobId,$item['repository_full_name'],'error',null,$e->getMessage());
            respond(500,['ok'=>false,'error'=>$e->getMessage(),'repository'=>$item['repository_full_name']]);
        }
    }

    if ($action === 'status') {
        $jobId = (int)($input['job_id'] ?? 0);
        $q = $pdo->prepare('SELECT * FROM repository_import_jobs WHERE id=?');
        $q->execute([$jobId]);
        $job = $q->fetch();
        if (!$job) respond(404,['ok'=>false,'error'=>'Job tidak ditemukan.']);
        $q = $pdo->prepare('SELECT repository_full_name,visibility,status,total_files,imported_files,skipped_files,secret_files,error_message FROM repository_import_items WHERE job_id=? ORDER BY id');
        $q->execute([$jobId]);
        respond(200,['ok'=>true,'job'=>$job,'repositories'=>$q->fetchAll()]);
    }
    respond(400,['ok'=>false,'error'=>'Action tidak dikenal.']);
} catch (Throwable $e) {
    respond(500,['ok'=>false,'error'=>$e->getMessage()]);
}

<?php
declare(strict_types=1);

/*
 * PlanetBintang GitHub Desktop — web companion.
 * Configure DB_* and GITHUB_TOKEN as server environment variables.
 * Never put a GitHub token in browser JavaScript or commit it to this repository.
 */
function envv(string $key, string $default = ''): string {
    $value = getenv($key);
    return $value === false ? $default : $value;
}
function db(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $host = envv('DB_HOST', '127.0.0.1');
    $name = envv('DB_NAME', 'webaplikasi');
    $user = envv('DB_USER', 'root');
    $pass = envv('DB_PASS', '');
    $pdo = new PDO("mysql:host={$host};dbname={$name};charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    return $pdo;
}
function github(string $path): array {
    $token = envv('GITHUB_TOKEN');
    if ($token === '') throw new RuntimeException('GITHUB_TOKEN belum dikonfigurasi di environment server.');
    $ch = curl_init('https://api.github.com' . $path);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_HTTPHEADER => [
            'Accept: application/vnd.github+json',
            'Authorization: Bearer ' . $token,
            'X-GitHub-Api-Version: 2022-11-28',
            'User-Agent: PlanetBintang-WebAplikasi'
        ]
    ]);
    $body = curl_exec($ch);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    curl_close($ch);
    if ($body === false) throw new RuntimeException('Koneksi GitHub gagal: ' . $error);
    $data = json_decode($body, true);
    if ($status < 200 || $status >= 300) {
        $message = is_array($data) ? ($data['message'] ?? 'GitHub API error') : 'GitHub API error';
        throw new RuntimeException("GitHub API HTTP {$status}: {$message}");
    }
    return is_array($data) ? $data : [];
}
function respond(array $data, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}
if (isset($_GET['api'])) {
    try {
        $pdo = db();
        $action = (string)$_GET['api'];
        if ($action === 'status') {
            $pdo->query('SELECT 1');
            $tokenReady = envv('GITHUB_TOKEN') !== '';
            respond(['ok'=>true, 'database'=>'connected', 'github_token'=>$tokenReady ? 'configured' : 'missing']);
        }
        if ($action === 'repositories') {
            $items = github('/user/repos?sort=updated&per_page=100');
            $save = $pdo->prepare('INSERT INTO github_repositories (github_repo_id,full_name,description,default_branch,visibility,html_url,is_private,synced_at) VALUES (?,?,?,?,?,?,?,NOW()) ON DUPLICATE KEY UPDATE full_name=VALUES(full_name),description=VALUES(description),default_branch=VALUES(default_branch),visibility=VALUES(visibility),html_url=VALUES(html_url),is_private=VALUES(is_private),synced_at=NOW()');
            foreach ($items as $r) $save->execute([(int)$r['id'],$r['full_name'],$r['description'] ?? null,$r['default_branch'] ?? null,$r['visibility'] ?? null,$r['html_url'],!empty($r['private']) ? 1 : 0]);
            respond(['ok'=>true,'items'=>array_map(fn($r)=>['name'=>$r['full_name'],'description'=>$r['description'] ?? '', 'branch'=>$r['default_branch'] ?? '', 'visibility'=>$r['visibility'] ?? '', 'url'=>$r['html_url']],$items)]);
        }
        if ($action === 'branches' || $action === 'commits') {
            $repo = trim((string)($_GET['repo'] ?? ''));
            if (!preg_match('/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/', $repo)) throw new InvalidArgumentException('Nama repository tidak valid.');
            $endpoint = $action === 'branches' ? "/repos/{$repo}/branches?per_page=100" : "/repos/{$repo}/commits?per_page=30";
            $items = github($endpoint);
            if ($action === 'branches') {
                $save = $pdo->prepare('INSERT INTO github_branches (repository_full_name,branch_name,commit_sha,synced_at) VALUES (?,?,?,NOW()) ON DUPLICATE KEY UPDATE commit_sha=VALUES(commit_sha),synced_at=NOW()');
                foreach ($items as $b) $save->execute([$repo,$b['name'],$b['commit']['sha']]);
                respond(['ok'=>true,'items'=>array_map(fn($b)=>['name'=>$b['name'],'sha'=>$b['commit']['sha']],$items)]);
            }
            $save = $pdo->prepare('INSERT INTO github_commits (repository_full_name,commit_sha,commit_message,author_name,committed_at,html_url,synced_at) VALUES (?,?,?,?,?,?,NOW()) ON DUPLICATE KEY UPDATE commit_message=VALUES(commit_message),author_name=VALUES(author_name),committed_at=VALUES(committed_at),html_url=VALUES(html_url),synced_at=NOW()');
            foreach ($items as $c) $save->execute([$repo,$c['sha'],$c['commit']['message'] ?? '',$c['commit']['author']['name'] ?? null,isset($c['commit']['author']['date']) ? date('Y-m-d H:i:s',strtotime($c['commit']['author']['date'])) : null,$c['html_url'] ?? null]);
            respond(['ok'=>true,'items'=>array_map(fn($c)=>['sha'=>substr($c['sha'],0,7),'message'=>strtok($c['commit']['message'] ?? '',"\n"),'author'=>$c['commit']['author']['name'] ?? 'Tidak diketahui','date'=>$c['commit']['author']['date'] ?? '', 'url'=>$c['html_url'] ?? '#'],$items)]);
        }
        respond(['ok'=>false,'error'=>'Endpoint tidak ditemukan.'],404);
    } catch (Throwable $e) {
        respond(['ok'=>false,'error'=>$e->getMessage()],500);
    }
}
?><!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>GitHub Desktop — PlanetBintang</title>
<style>
:root{color-scheme:light;--blue:#087fc7;--ink:#17324a;--muted:#6d8294;--line:#dce8f1;--bg:#f2f7fb;--panel:#fff}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px Inter,system-ui,Segoe UI,sans-serif}
header{height:64px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 22px;position:sticky;top:0;z-index:2}
.brand{display:flex;align-items:center;gap:12px;font-weight:750;font-size:17px}.logo{width:34px;height:34px;border-radius:10px;background:var(--blue);color:white;display:grid;place-items:center;font-weight:900}
small,.muted{color:var(--muted)}button,select{font:inherit}button{border:0;border-radius:9px;padding:10px 14px;background:var(--blue);color:white;cursor:pointer;font-weight:650}button.secondary{background:#e8f3fa;color:#17618f}button:disabled{opacity:.55;cursor:wait}
main{max-width:1200px;margin:26px auto;padding:0 18px}.hero{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:20px}.hero h1{font-size:25px;margin:0 0 5px}.grid{display:grid;grid-template-columns:280px 1fr;gap:18px}.panel{background:var(--panel);border:1px solid var(--line);border-radius:15px;padding:18px;box-shadow:0 5px 18px #234a6610}.panel h2{font-size:15px;margin:0 0 14px}.status{display:flex;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--line)}.status:last-child{border:0}.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#d49a35;margin-right:7px}.dot.ok{background:#1baf72}.repo{padding:14px;border:1px solid var(--line);border-radius:11px;margin-bottom:10px;cursor:pointer}.repo:hover,.repo.active{border-color:#76b9e1;background:#f5fbff}.repo strong{display:block;margin-bottom:5px}.repo small{display:block}.toolbar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}.toolbar input{flex:1;min-width:180px;border:1px solid var(--line);border-radius:9px;padding:10px}.content{min-height:350px}.item{padding:13px 0;border-bottom:1px solid var(--line)}.item:last-child{border:0}.item strong{display:block;margin-bottom:5px}.empty{padding:45px 15px;text-align:center;color:var(--muted)}.notice{background:#fff8e7;border:1px solid #f0dfb5;border-radius:10px;padding:12px;margin-bottom:15px;color:#745b1c}.tag{font-size:11px;background:#eaf4fb;color:#246b98;padding:4px 7px;border-radius:20px}
@media(max-width:760px){.grid{grid-template-columns:1fr}.hero{align-items:flex-start;flex-direction:column}header{padding:0 14px}}
</style></head>
<body>
<header><div class="brand"><div class="logo">GH</div><div>GitHub Desktop <small style="display:block;font-size:11px;font-weight:500">PLANETBINTANG · WEBAPLIKASI</small></div></div><button class="secondary" onclick="loadStatus()">Periksa koneksi</button></header>
<main><div class="hero"><div><h1>Repository Workspace</h1><div class="muted">Kelola repository, branch, dan riwayat commit GitHub.</div></div><button id="refresh" onclick="loadRepos()">↻ Sinkronkan repository</button></div>
<div id="notice" class="notice">Aplikasi web ini memerlukan konfigurasi PHP, MySQL, dan GITHUB_TOKEN di server. Token tidak disimpan di browser maupun database.</div>
<div class="grid"><aside class="panel"><h2>Status sistem</h2><div class="status"><span>Database MySQL</span><b id="dbState">Memeriksa…</b></div><div class="status"><span>GitHub API</span><b id="ghState">Memeriksa…</b></div><h2 style="margin-top:22px">Repository</h2><div id="repos" class="empty">Tekan Sinkronkan repository.</div></aside>
<section class="panel content"><div class="toolbar"><input id="filter" placeholder="Cari repository…" oninput="filterRepos()"><button class="secondary" onclick="showTab('branches')">Branch</button><button class="secondary" onclick="showTab('commits')">Commit</button></div><div id="detail"><div class="empty">Pilih repository untuk melihat branch dan riwayat commit.</div></div></section></div>
</main>
<script>
let repositories=[],selected='';
async function api(q){const r=await fetch('?api='+q,{headers:{'Accept':'application/json'}});const j=await r.json();if(!r.ok||!j.ok)throw new Error(j.error||'Permintaan gagal');return j}
function state(id,txt,ok){const el=document.getElementById(id);el.textContent=txt;el.style.color=ok?'#13865b':'#bd7a20'}
async function loadStatus(){try{const s=await api('status');state('dbState','Terhubung',true);state('ghState',s.github_token==='configured'?'Token siap':'Token belum diatur',s.github_token==='configured');}catch(e){state('dbState','Tidak terhubung',false);state('ghState','Belum tersedia',false);document.getElementById('notice').textContent=e.message}}
async function loadRepos(){const b=document.getElementById('refresh');b.disabled=true;b.textContent='Menyinkronkan…';try{const d=await api('repositories');repositories=d.items;renderRepos();document.getElementById('notice').textContent='Sinkronisasi selesai. Data repository dan metadata disimpan ke tabel phpMyAdmin.';loadStatus()}catch(e){document.getElementById('notice').textContent=e.message}finally{b.disabled=false;b.textContent='↻ Sinkronkan repository'}}
function renderRepos(){const box=document.getElementById('repos');const term=document.getElementById('filter').value.toLowerCase();const rows=repositories.filter(r=>r.name.toLowerCase().includes(term));box.className='';box.innerHTML=rows.length?rows.map(r=>'<div class="repo '+(selected===r.name?'active':'')+'" data-repo="'+encodeURIComponent(r.name)+'"><strong>'+esc(r.name)+'</strong><small>'+esc(r.description||'Tanpa deskripsi')+'</small><small style="margin-top:7px">'+esc(r.branch)+' · '+esc(r.visibility)+'</small></div>').join(''):'<div class="empty">Repository tidak ditemukan.</div>';box.querySelectorAll('[data-repo]').forEach(el=>el.onclick=()=>selectRepo(decodeURIComponent(el.dataset.repo)))}
function filterRepos(){renderRepos()}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function selectRepo(name){selected=name;renderRepos();showTab('branches')}
async function showTab(tab){if(!selected){document.getElementById('detail').innerHTML='<div class="empty">Pilih repository terlebih dahulu.</div>';return}const box=document.getElementById('detail');box.innerHTML='<div class="empty">Memuat '+tab+'…</div>';try{const d=await api(tab+'&repo='+encodeURIComponent(selected));box.innerHTML='<h2>'+esc(selected)+' — '+(tab==='branches'?'Branch':'Commit')+'</h2>'+(d.items.length?d.items.map(x=>tab==='branches'?'<div class="item"><strong>'+esc(x.name)+'</strong><small>'+esc(x.sha)+'</small></div>':'<div class="item"><strong>'+esc(x.message)+'</strong><small>'+esc(x.sha)+' · '+esc(x.author)+' · '+esc(x.date)+'</small></div>').join(''):'<div class="empty">Belum ada data.</div>')}catch(e){box.innerHTML='<div class="notice">'+esc(e.message)+'</div>'}}
loadStatus();
</script></body></html>
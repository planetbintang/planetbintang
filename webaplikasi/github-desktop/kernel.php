<?php
declare(strict_types=1);

/**
 * PlanetBintang GitHub Repository Kernel
 * Server-side GitHub REST bridge for the /webaplikasi/ desktop.
 * Requires PHP 8.1+, cURL, and GITHUB_TOKEN in server environment.
 * Never expose tokens to browser code or commit them.
 */
function cfg(string $key, string $fallback=''): string {
    $v = getenv($key);
    return $v === false ? $fallback : $v;
}
function out(array $data, int $status=200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE);
    exit;
}
function gh(string $path, string $method='GET', ?array $body=null): array {
    $token=cfg('GITHUB_TOKEN');
    if ($token==='') throw new RuntimeException('GITHUB_TOKEN belum dipasang pada environment server.');
    if (!str_starts_with($path,'/') || str_contains($path,'..')) throw new InvalidArgumentException('Path API tidak valid.');
    $ch=curl_init('https://api.github.com'.$path);
    $headers=['Accept: application/vnd.github+json','Authorization: Bearer '.$token,'X-GitHub-Api-Version: 2022-11-28','User-Agent: PlanetBintang-Repository-Kernel'];
    if ($body!==null) $headers[]='Content-Type: application/json';
    curl_setopt_array($ch,[CURLOPT_RETURNTRANSFER=>true,CURLOPT_TIMEOUT=>30,CURLOPT_CUSTOMREQUEST=>$method,CURLOPT_HTTPHEADER=>$headers]);
    if ($body!==null) curl_setopt($ch,CURLOPT_POSTFIELDS,json_encode($body,JSON_UNESCAPED_SLASHES));
    $raw=curl_exec($ch); $code=(int)curl_getinfo($ch,CURLINFO_HTTP_CODE); $err=curl_error($ch); curl_close($ch);
    if ($raw===false) throw new RuntimeException('Koneksi GitHub gagal: '.$err);
    $data=json_decode($raw,true);
    if ($code<200||$code>=300) {
        $msg=is_array($data)?($data['message']??'GitHub API error'):'GitHub API error';
        throw new RuntimeException('GitHub API HTTP '.$code.': '.$msg);
    }
    return is_array($data)?$data:[];
}
function repoName(): string {
    $repo=trim((string)($_GET['repo']??''));
    if (!preg_match('/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/',$repo)) throw new InvalidArgumentException('Parameter repo harus owner/name.');
    return $repo;
}
try {
    $action=(string)($_GET['action']??'health');
    if ($action==='health') {
        $u=gh('/user');
        out(['ok'=>true,'kernel'=>'PlanetBintang GitHub Repository Kernel','version'=>'1.0.0','authenticated_as'=>$u['login']??null,'scope'=>'Repositori yang dapat diakses token','capabilities'=>['repositories','branches','commits','tree','read-file','write-file']]);
    }
    if ($action==='repositories') {
        $page=max(1,(int)($_GET['page']??1));
        $visibility=(string)($_GET['visibility']??'all');
        if (!in_array($visibility,['all','public','private'],true)) $visibility='all';
        $items=gh('/user/repos?sort=updated&per_page=100&page='.$page.'&visibility='.$visibility);
        out(['ok'=>true,'page'=>$page,'count'=>count($items),'items'=>array_map(static fn($r)=>['id'=>$r['id'],'full_name'=>$r['full_name'],'description'=>$r['description']??'','private'=>(bool)$r['private'],'default_branch'=>$r['default_branch']??'','updated_at'=>$r['updated_at']??null,'html_url'=>$r['html_url'],'clone_url'=>$r['clone_url']],$items)]);
    }
    $repo=repoName();
    if ($action==='branches') out(['ok'=>true,'items'=>gh('/repos/'.$repo.'/branches?per_page=100')]);
    if ($action==='commits') {
        $branch=rawurlencode((string)($_GET['branch']??''));
        $q=$branch!==''?'&sha='.$branch:'';
        out(['ok'=>true,'items'=>gh('/repos/'.$repo.'/commits?per_page=50'.$q)]);
    }
    if ($action==='tree') {
        $branch=(string)($_GET['branch']??'');
        if ($branch==='') {
            $meta=gh('/repos/'.$repo);
            $branch=(string)($meta['default_branch']??'');
        }
        $ref=gh('/repos/'.$repo.'/git/ref/heads/'.str_replace('%2F','/',rawurlencode($branch)));
        $commit=gh('/repos/'.$repo.'/git/commits/'.$ref['object']['sha']);
        $tree=gh('/repos/'.$repo.'/git/trees/'.$commit['tree']['sha'].'?recursive=1');
        out(['ok'=>true,'branch'=>$branch,'truncated'=>(bool)($tree['truncated']??false),'items'=>$tree['tree']??[]]);
    }
    if ($action==='read') {
        $path=ltrim((string)($_GET['path']??''),'/');
        if ($path===''||str_contains($path,'..')) throw new InvalidArgumentException('Path berkas tidak valid.');
        $ref=rawurlencode((string)($_GET['ref']??''));
        $url='/repos/'.$repo.'/contents/'.implode('/',array_map('rawurlencode',explode('/',$path))).($ref!==''?'?ref='.$ref:'');
        $file=gh($url);
        if (($file['type']??'')!=='file') throw new RuntimeException('Path bukan berkas tunggal.');
        $content=base64_decode((string)($file['content']??''),true);
        out(['ok'=>true,'name'=>$file['name'],'path'=>$file['path'],'sha'=>$file['sha'],'encoding'=>'base64','content'=>$content===false?null:$content,'html_url'=>$file['html_url']??null]);
    }
    if ($action==='write' && $_SERVER['REQUEST_METHOD']==='POST') {
        $adminKey=cfg('KERNEL_ADMIN_KEY');
        $provided=(string)($_SERVER['HTTP_X_KERNEL_KEY']??'');
        if ($adminKey==='' || $provided==='' || !hash_equals($adminKey,$provided)) throw new RuntimeException('Akses tulis ditolak: konfigurasi kunci admin kernel tidak valid.');
        $input=json_decode((string)file_get_contents('php://input'),true);
        if (!is_array($input)) throw new InvalidArgumentException('Body JSON tidak valid.');
        $path=ltrim((string)($input['path']??''),'/');
        $content=(string)($input['content']??'');
        $message=trim((string)($input['message']??'Update via PlanetBintang Repository Kernel'));
        $branch=trim((string)($input['branch']??''));
        $sha=trim((string)($input['sha']??''));
        if ($path===''||str_contains($path,'..')||$branch===''||$message==='') throw new InvalidArgumentException('path, branch, dan message wajib diisi.');
        if (strlen($content)>900000) throw new InvalidArgumentException('Berkas melebihi batas 900 KB untuk endpoint ini.');
        $payload=['message'=>$message,'content'=>base64_encode($content),'branch'=>$branch];
        if ($sha!=='') $payload['sha']=$sha;
        $saved=gh('/repos/'.$repo.'/contents/'.implode('/',array_map('rawurlencode',explode('/',$path))),'PUT',$payload);
        out(['ok'=>true,'commit_sha'=>$saved['commit']['sha']??null,'content_sha'=>$saved['content']['sha']??null,'path'=>$path],201);
    }
    out(['ok'=>false,'error'=>'Aksi tidak dikenal atau metode HTTP salah.'],404);
} catch (Throwable $e) {
    out(['ok'=>false,'error'=>$e->getMessage()],500);
}

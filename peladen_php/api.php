<?php
declare(strict_types=1);
define('INTI_AIUONE_API', true);
require_once __DIR__ . '/penghubung.php';

mulai_sesi_aman();
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('Permissions-Policy: camera=(), microphone=(), geolocation=()');

$metode = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$tindakan = (string)($_GET['tindakan'] ?? '');

function daftar_sumber_sindikasi(): array {
    return [
        ['nama' => 'ANTARA Nasional', 'alamat' => 'https://www.antaranews.com/rss/terkini.xml', 'domain' => 'www.antaranews.com', 'domain_artikel' => ['www.antaranews.com', 'antaranews.com']],
        ['nama' => 'Detikcom', 'alamat' => 'https://news.detik.com/berita/rss', 'domain' => 'news.detik.com', 'domain_artikel' => ['news.detik.com']],
        ['nama' => 'BBC News Indonesia', 'alamat' => 'https://feeds.bbci.co.uk/indonesia/rss.xml', 'domain' => 'feeds.bbci.co.uk', 'domain_artikel' => ['www.bbc.com', 'www.bbc.co.uk', 'bbc.com', 'bbc.co.uk']],
        ['nama' => 'CNN Indonesia', 'alamat' => 'https://www.cnnindonesia.com/rss', 'domain' => 'www.cnnindonesia.com', 'domain_artikel' => ['www.cnnindonesia.com', 'cnnindonesia.com']],
        ['nama' => 'CNBC Indonesia', 'alamat' => 'https://www.cnbcindonesia.com/rss', 'domain' => 'www.cnbcindonesia.com', 'domain_artikel' => ['www.cnbcindonesia.com', 'cnbcindonesia.com']],
        ['nama' => 'Republika', 'alamat' => 'https://republika.co.id/rss', 'domain' => 'republika.co.id', 'domain_artikel' => ['republika.co.id', 'www.republika.co.id']],
        ['nama' => 'CNA Indonesia', 'alamat' => 'https://www.cna.id/api/v1/rss-outbound-feed?_format=xml', 'domain' => 'www.cna.id', 'domain_artikel' => ['www.cna.id', 'cna.id']],
        ['nama' => 'DW Indonesia', 'alamat' => 'https://rss.dw.com/xml/rss-ind-all', 'domain' => 'rss.dw.com', 'domain_artikel' => ['www.dw.com', 'dw.com']],
        ['nama' => 'The Conversation Indonesia', 'alamat' => 'https://theconversation.com/id/articles.atom', 'domain' => 'theconversation.com', 'domain_artikel' => ['theconversation.com']],
    ];
}
function teks_sindikasi(?string $nilai, int $maksimum = 600): string {
    $teks = trim(strip_tags(html_entity_decode($nilai ?? '', ENT_QUOTES | ENT_HTML5, 'UTF-8')));
    $teks = preg_replace('/\s+/u', ' ', $teks) ?? '';
    return mb_substr($teks, 0, $maksimum, 'UTF-8');
}
function ambil_sindikasi(): array {
    $berkas_cache = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'inti_aiuone_sindikasi_cache.json';
    if (is_file($berkas_cache) && (time() - (int)filemtime($berkas_cache)) < 300) {
        $tersimpan = json_decode((string)file_get_contents($berkas_cache), true);
        if (is_array($tersimpan) && isset($tersimpan['data'])) return $tersimpan;
    }
    if (!function_exists('curl_multi_init') || !function_exists('simplexml_load_string')) {
        keluaran_json(['berhasil' => false, 'pesan' => 'Peladen memerlukan ekstensi cURL dan SimpleXML untuk membaca RSS.'], 503);
    }
    $sumber = daftar_sumber_sindikasi();
    $multi = curl_multi_init();
    $pegangan = [];
    foreach ($sumber as $i => $asal) {
        $c = curl_init($asal['alamat']);
        curl_setopt_array($c, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_CONNECTTIMEOUT => 5,
            CURLOPT_TIMEOUT => 10,
            CURLOPT_MAXFILESIZE => 1500000,
            CURLOPT_USERAGENT => 'INTI.AIUONE News Aggregator/1.0 (+https://github.com/planetbintang/inti.aiuone)',
            CURLOPT_HTTPHEADER => ['Accept: application/rss+xml, application/atom+xml, application/xml, text/xml'],
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_SSL_VERIFYHOST => 2,
        ]);
        curl_multi_add_handle($multi, $c);
        $pegangan[$i] = $c;
    }
    $aktif = null;
    do {
        $status = curl_multi_exec($multi, $aktif);
        if ($aktif) curl_multi_select($multi, 1.0);
    } while ($aktif && $status === CURLM_OK);

    $hasil = [];
    $gagal = [];
    foreach ($pegangan as $i => $c) {
        $isi = curl_multi_getcontent($c);
        $kode = (int)curl_getinfo($c, CURLINFO_HTTP_CODE);
        $jenis = (string)curl_getinfo($c, CURLINFO_CONTENT_TYPE);
        if ($kode >= 200 && $kode < 300 && is_string($isi) && $isi !== '' && strlen($isi) <= 1500000) {
            $sebelumnya = libxml_use_internal_errors(true);
            $xml = simplexml_load_string($isi, SimpleXMLElement::class, LIBXML_NONET | LIBXML_NOCDATA);
            libxml_clear_errors();
            libxml_use_internal_errors($sebelumnya);
            if ($xml !== false) {
                $entri = [];
                if (isset($xml->channel->item)) {
                    foreach ($xml->channel->item as $item) {
                        $entri[] = [
                            'judul' => teks_sindikasi((string)($item->title ?? ''), 240),
                            'ringkasan' => teks_sindikasi((string)($item->description ?? ''), 420),
                            'tautan' => trim((string)($item->link ?? '')),
                            'tanggal' => trim((string)($item->pubDate ?? '')),
                            'kategori' => teks_sindikasi((string)($item->category ?? ''), 80),
                        ];
                    }
                } elseif (isset($xml->entry)) {
                    foreach ($xml->entry as $item) {
                        $tautan = '';
                        foreach ($item->link as $link) {
                            $atribut = $link->attributes();
                            if ((string)($atribut['rel'] ?? 'alternate') === 'alternate') {
                                $tautan = (string)($atribut['href'] ?? '');
                                if ($tautan !== '') break;
                            }
                        }
                        $entri[] = [
                            'judul' => teks_sindikasi((string)($item->title ?? ''), 240),
                            'ringkasan' => teks_sindikasi((string)($item->summary ?? $item->content ?? ''), 420),
                            'tautan' => trim($tautan),
                            'tanggal' => trim((string)($item->published ?? $item->updated ?? '')),
                            'kategori' => '',
                        ];
                    }
                }
                $asal = $sumber[$i];
                foreach (array_slice($entri, 0, 12) as $item) {
                    $url = filter_var($item['tautan'], FILTER_VALIDATE_URL);
                    $host = $url ? strtolower((string)parse_url($item['tautan'], PHP_URL_HOST)) : '';
                    if (!$url || !in_array($host, $asal['domain_artikel'] ?? [$asal['domain']], true) || !str_starts_with(strtolower($item['tautan']), 'https://') || $item['judul'] === '') continue;
                    $waktu = $item['tanggal'] !== '' ? strtotime($item['tanggal']) : false;
                    $hasil[] = [
                        'sumber' => $asal['nama'],
                        'judul' => $item['judul'],
                        'ringkasan' => $item['ringkasan'],
                        'tautan' => $item['tautan'],
                        'tanggal' => $waktu ? date(DATE_ATOM, $waktu) : null,
                        'kategori' => $item['kategori'],
                    ];
                }
            } else {
                $gagal[] = $sumber[$i]['nama'];
            }
        } else {
            $gagal[] = $sumber[$i]['nama'];
        }
        curl_multi_remove_handle($multi, $c);
        curl_close($c);
    }
    curl_multi_close($multi);
    usort($hasil, static function(array $a, array $b): int {
        return strcmp((string)($b['tanggal'] ?? ''), (string)($a['tanggal'] ?? ''));
    });
    $keluaran = ['berhasil' => true, 'data' => array_slice($hasil, 0, 120), 'jumlah' => count($hasil), 'sumber' => count($sumber), 'sumber_gagal' => $gagal, 'diperbarui_pada' => date(DATE_ATOM)];
    @file_put_contents($berkas_cache, json_encode($keluaran, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), LOCK_EX);
    return $keluaran;
}

$db = sambungan_basis_data();

if ($metode === 'GET' && $tindakan === 'sindikasi') {
    $hasil = ambil_sindikasi();
    $simpan = $db->prepare("INSERT INTO berita_sindikasi (sidik_tautan, sumber, judul, ringkasan, tautan, kategori_sumber, waktu_terbit) VALUES (?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE judul=VALUES(judul), ringkasan=VALUES(ringkasan), waktu_terbit=VALUES(waktu_terbit)");
    foreach ($hasil['data'] as $item) {
        $simpan->execute([
            hash('sha256', $item['tautan']),
            $item['sumber'],
            $item['judul'],
            $item['ringkasan'],
            $item['tautan'],
            $item['kategori'],
            !empty($item['tanggal']) ? date('Y-m-d H:i:s', strtotime($item['tanggal'])) : null
        ]);
    }
    $batas = min(50, max(10, (int)($_GET['batas'] ?? 30)));
    $halaman = max(1, (int)($_GET['halaman'] ?? 1));
    $offset = ($halaman - 1) * $batas;
    $cari = trim((string)($_GET['cari'] ?? ''));
    if ($cari !== '') {
        $jumlahQ = $db->prepare('SELECT COUNT(*) FROM berita_sindikasi WHERE MATCH(judul, ringkasan) AGAINST (? IN NATURAL LANGUAGE MODE)');
        $jumlahQ->execute([$cari]);
        $jumlah = (int)$jumlahQ->fetchColumn();
        $q = $db->prepare('SELECT sumber, judul, ringkasan, tautan, kategori_sumber AS kategori, waktu_terbit AS tanggal FROM berita_sindikasi WHERE MATCH(judul, ringkasan) AGAINST (? IN NATURAL LANGUAGE MODE) ORDER BY COALESCE(waktu_terbit, dibuat_pada) DESC, id DESC LIMIT ? OFFSET ?');
        $q->bindValue(1, $cari);
        $q->bindValue(2, $batas, PDO::PARAM_INT);
        $q->bindValue(3, $offset, PDO::PARAM_INT);
    } else {
        $jumlah = (int)$db->query('SELECT COUNT(*) FROM berita_sindikasi')->fetchColumn();
        $q = $db->prepare('SELECT sumber, judul, ringkasan, tautan, kategori_sumber AS kategori, waktu_terbit AS tanggal FROM berita_sindikasi ORDER BY COALESCE(waktu_terbit, dibuat_pada) DESC, id DESC LIMIT ? OFFSET ?');
        $q->bindValue(1, $batas, PDO::PARAM_INT);
        $q->bindValue(2, $offset, PDO::PARAM_INT);
    }
    $q->execute();
    $hasil['data'] = $q->fetchAll();
    foreach ($hasil['data'] as &$item) {
        if (!empty($item['tanggal'])) $item['tanggal'] = date(DATE_ATOM, strtotime($item['tanggal']));
    }
    unset($item);
    $hasil['jumlah_arsip'] = $jumlah;
    $hasil['halaman'] = $halaman;
    $hasil['batas'] = $batas;
    $hasil['ada_lagi'] = ($offset + count($hasil['data'])) < $jumlah;
    header('Cache-Control: no-store');
    keluaran_json($hasil);
}

function token_aman(): void {
    $token = (string)($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
    if (empty($_SESSION['token_csrf']) || !hash_equals($_SESSION['token_csrf'], $token)) {
        keluaran_json(['berhasil' => false, 'pesan' => 'Token keamanan tidak valid. Muat ulang sesi dan coba kembali.'], 403);
    }
}
function teks_wajib(array $data, string $kunci, int $maksimum): string {
    $nilai = trim((string)($data[$kunci] ?? ''));
    if ($nilai === '' || mb_strlen($nilai) > $maksimum) {
        keluaran_json(['berhasil' => false, 'pesan' => 'Data ' . $kunci . ' wajib diisi dan tidak boleh melebihi ' . $maksimum . ' karakter.'], 422);
    }
    return $nilai;
}

if ($metode === 'GET' && $tindakan === 'kategori') {
    $q = $db->query('SELECT id, nama, alamat_ringkas, keterangan FROM kategori ORDER BY nama');
    keluaran_json(['berhasil' => true, 'data' => $q->fetchAll()]);
}
if ($metode === 'GET' && $tindakan === 'berita') {
    $batas = min(50, max(1, (int)($_GET['batas'] ?? 20)));
    $halaman = max(1, (int)($_GET['halaman'] ?? 1));
    $offset = ($halaman - 1) * $batas;
    $kategori = trim((string)($_GET['kategori'] ?? ''));
    $sqlBerita = "SELECT b.id,b.judul,b.alamat_ringkas,b.ringkasan,b.gambar,b.diterbitkan_pada,k.nama AS kategori,p.nama_lengkap AS penulis,
      (SELECT COUNT(*) FROM berita_pembacaan v WHERE v.berita_id=b.id) AS jumlah_baca,
      (SELECT COUNT(*) FROM berita_suka s WHERE s.berita_id=b.id) AS jumlah_suka,
      (SELECT COUNT(*) FROM berita_komentar c WHERE c.berita_id=b.id AND c.status='tampil') AS jumlah_komentar,
      (SELECT jumlah_bagikan FROM berita_statistik st WHERE st.berita_id=b.id) AS jumlah_bagikan,
      CASE WHEN EXISTS (SELECT 1 FROM berita_suka sx WHERE sx.berita_id=b.id AND sx.pengguna_id=?) THEN 1 ELSE 0 END AS sudah_suka
      FROM berita b JOIN kategori k ON k.id=b.kategori_id JOIN pengguna p ON p.id=b.pengguna_id WHERE b.status_terbit='terbit'";
    if ($kategori !== '') {
        $q = $db->prepare($sqlBerita . " AND k.alamat_ringkas=? ORDER BY b.diterbitkan_pada DESC LIMIT ? OFFSET ?");
        $q->bindValue(1, (int)($_SESSION['pengguna']['id'] ?? 0), PDO::PARAM_INT);
        $q->bindValue(2, $kategori);
        $q->bindValue(3, $batas, PDO::PARAM_INT);
        $q->bindValue(4, $offset, PDO::PARAM_INT);
    } else {
        $q = $db->prepare($sqlBerita . " ORDER BY b.diterbitkan_pada DESC LIMIT ? OFFSET ?");
        $q->bindValue(1, (int)($_SESSION['pengguna']['id'] ?? 0), PDO::PARAM_INT);
        $q->bindValue(2, $batas, PDO::PARAM_INT);
        $q->bindValue(3, $offset, PDO::PARAM_INT);
    }
    $q->execute();
    $daftar = $q->fetchAll();
    foreach ($daftar as &$item) $item['jumlah_bagikan'] = (int)($item['jumlah_bagikan'] ?? 0);
    unset($item);
    keluaran_json(['berhasil' => true, 'data' => $daftar, 'halaman' => $halaman]);
}
if ($metode === 'GET' && $tindakan === 'detail_berita') {
    $slug = trim((string)($_GET['alamat_ringkas'] ?? ''));
    $q = $db->prepare("SELECT id FROM berita WHERE status_terbit='terbit' AND alamat_ringkas=? LIMIT 1");
    $q->execute([$slug]);
    $idBerita = (int)$q->fetchColumn();
    if (!$idBerita) keluaran_json(['berhasil' => false, 'pesan' => 'Berita tidak ditemukan.'], 404);
    $sidikPembaca = hash('sha256', session_id() . '|' . $idBerita);
    $catat = $db->prepare('INSERT IGNORE INTO berita_pembacaan (berita_id, sidik_pembaca) VALUES (?, ?)');
    $catat->execute([$idBerita, $sidikPembaca]);
    $q = $db->prepare("SELECT b.id,b.judul,b.alamat_ringkas,b.ringkasan,b.isi,b.gambar,b.diterbitkan_pada,k.nama AS kategori,p.nama_lengkap AS penulis,
      (SELECT COUNT(*) FROM berita_pembacaan v WHERE v.berita_id=b.id) AS jumlah_baca,
      (SELECT COUNT(*) FROM berita_suka s WHERE s.berita_id=b.id) AS jumlah_suka,
      (SELECT COUNT(*) FROM berita_komentar c WHERE c.berita_id=b.id AND c.status='tampil') AS jumlah_komentar,
      (SELECT jumlah_bagikan FROM berita_statistik st WHERE st.berita_id=b.id) AS jumlah_bagikan
      FROM berita b JOIN kategori k ON k.id=b.kategori_id JOIN pengguna p ON p.id=b.pengguna_id WHERE b.id=? LIMIT 1");
    $q->execute([$idBerita]);
    $berita = $q->fetch();
    $berita['jumlah_bagikan'] = (int)($berita['jumlah_bagikan'] ?? 0);
    $q = $db->prepare("SELECT c.id,c.isi,c.dibuat_pada,p.nama_lengkap FROM berita_komentar c JOIN pengguna p ON p.id=c.pengguna_id WHERE c.berita_id=? AND c.status='tampil' ORDER BY c.dibuat_pada DESC LIMIT 100");
    $q->execute([$idBerita]);
    $komentar = $q->fetchAll();
    $sudahSuka = false;
    if (!empty($_SESSION['pengguna']['id'])) {
      $cek = $db->prepare('SELECT 1 FROM berita_suka WHERE berita_id=? AND pengguna_id=? LIMIT 1');
      $cek->execute([$idBerita, $_SESSION['pengguna']['id']]);
      $sudahSuka = (bool)$cek->fetchColumn();
    }
    keluaran_json(['berhasil' => true, 'data' => $berita, 'komentar' => $komentar, 'sudah_suka' => $sudahSuka]);
}
if ($metode === 'GET' && $tindakan === 'sesi') {
    keluaran_json(['berhasil' => true, 'pengguna' => $_SESSION['pengguna'] ?? null, 'token_csrf' => $_SESSION['token_csrf'] ?? null]);
}
if ($metode === 'POST' && $tindakan === 'registrasi') {
    $data = data_masuk();
    $nama = teks_wajib($data, 'nama_lengkap', 150);
    $surel = filter_var($data['alamat_surel'] ?? '', FILTER_VALIDATE_EMAIL);
    $sandi = (string)($data['kata_sandi'] ?? '');
    if (!$surel || strlen($sandi) < 10) keluaran_json(['berhasil' => false, 'pesan' => 'Gunakan surel yang sah dan kata sandi minimal 10 karakter.'], 422);
    try {
        $q = $db->prepare('INSERT INTO pengguna (nama_lengkap,alamat_surel,kata_sandi) VALUES (?,?,?)');
        $q->execute([$nama, $surel, password_hash($sandi, PASSWORD_DEFAULT)]);
        $akun = ['id' => (int)$db->lastInsertId(), 'nama_lengkap' => $nama, 'alamat_surel' => $surel, 'peran' => 'pembaca'];
        session_regenerate_id(true);
        $_SESSION['pengguna'] = $akun;
        $_SESSION['token_csrf'] = bin2hex(random_bytes(32));
        keluaran_json(['berhasil' => true, 'pesan' => 'Registrasi berhasil.', 'pengguna' => $akun, 'token_csrf' => $_SESSION['token_csrf']], 201);
    } catch (PDOException $e) {
        if ($e->getCode() === '23000') keluaran_json(['berhasil' => false, 'pesan' => 'Alamat surel sudah terdaftar.'], 409);
        throw $e;
    }
}
if ($metode === 'POST' && $tindakan === 'masuk') {
    $data = data_masuk();
    $surel = filter_var($data['alamat_surel'] ?? '', FILTER_VALIDATE_EMAIL);
    $sandi = (string)($data['kata_sandi'] ?? '');
    if (!$surel || $sandi === '') keluaran_json(['berhasil' => false, 'pesan' => 'Alamat surel atau kata sandi tidak valid.'], 422);
    $q = $db->prepare("SELECT id,nama_lengkap,alamat_surel,kata_sandi,peran FROM pengguna WHERE alamat_surel=? AND status_akun='aktif' LIMIT 1");
    $q->execute([$surel]);
    $akun = $q->fetch();
    if (!$akun || !password_verify($sandi, $akun['kata_sandi'])) keluaran_json(['berhasil' => false, 'pesan' => 'Kredensial tidak cocok.'], 401);
    session_regenerate_id(true);
    unset($akun['kata_sandi']);
    $_SESSION['pengguna'] = $akun;
    $_SESSION['token_csrf'] = bin2hex(random_bytes(32));
    keluaran_json(['berhasil' => true, 'pengguna' => $akun, 'token_csrf' => $_SESSION['token_csrf']]);
}
if ($metode === 'POST' && $tindakan === 'keluar') {
    token_aman();
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', ['expires' => time()-42000, 'path' => $p['path'], 'domain' => $p['domain'], 'secure' => $p['secure'], 'httponly' => $p['httponly'], 'samesite' => 'Lax']);
    }
    session_destroy();
    keluaran_json(['berhasil' => true, 'pesan' => 'Sesi telah diakhiri.']);
}
if ($metode === 'POST' && $tindakan === 'langganan') {
    $data = data_masuk();
    $surel = filter_var($data['alamat_surel'] ?? '', FILTER_VALIDATE_EMAIL);
    if (!$surel) keluaran_json(['berhasil' => false, 'pesan' => 'Alamat surel tidak valid.'], 422);
    $q = $db->prepare("INSERT INTO langganan (alamat_surel,status) VALUES (?,'aktif') ON DUPLICATE KEY UPDATE status='aktif'");
    $q->execute([$surel]);
    keluaran_json(['berhasil' => true, 'pesan' => 'Pendaftaran informasi berhasil.']);
}
if ($metode === 'POST' && $tindakan === 'terbitkan_berita') {
    $pengguna = wajib_masuk();
    token_aman();
    if (!in_array($pengguna['peran'], ['redaktur','administrator'], true)) keluaran_json(['berhasil' => false, 'pesan' => 'Akses redaksi diperlukan.'], 403);
    $data = data_masuk();
    $judul = teks_wajib($data, 'judul', 220);
    $slug = strtolower(trim((string)($data['alamat_ringkas'] ?? '')));
    $ringkasan = teks_wajib($data, 'ringkasan', 1000);
    $isi = teks_wajib($data, 'isi', 100000);
    $kategori = filter_var($data['kategori_id'] ?? null, FILTER_VALIDATE_INT);
    if (!$kategori || !preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug)) keluaran_json(['berhasil' => false, 'pesan' => 'Kategori atau alamat ringkas tidak valid. Gunakan huruf kecil, angka, dan tanda hubung pada alamat berita.'], 422);
    $status = ($data['status_terbit'] ?? 'draf') === 'terbit' ? 'terbit' : 'draf';
    $q = $db->prepare('INSERT INTO berita (pengguna_id,kategori_id,judul,alamat_ringkas,ringkasan,isi,status_terbit,diterbitkan_pada) VALUES (?,?,?,?,?,?,?,?)');
    $q->execute([$pengguna['id'],$kategori,$judul,$slug,$ringkasan,$isi,$status,$status === 'terbit' ? date('Y-m-d H:i:s') : null]);
    keluaran_json(['berhasil' => true, 'id' => (int)$db->lastInsertId()], 201);
}

if ($metode === 'GET' && $tindakan === 'dashboard') {
    $pengguna = wajib_masuk();
    $q = $db->prepare("SELECT b.id,b.kategori_id,b.judul,b.alamat_ringkas,b.ringkasan,b.isi,b.status_terbit,b.dibuat_pada,b.diterbitkan_pada,
      (SELECT COUNT(*) FROM berita_pembacaan v WHERE v.berita_id=b.id) AS jumlah_baca,
      (SELECT COUNT(*) FROM berita_suka s WHERE s.berita_id=b.id) AS jumlah_suka,
      (SELECT COUNT(*) FROM berita_komentar c WHERE c.berita_id=b.id AND c.status='tampil') AS jumlah_komentar,
      (SELECT jumlah_bagikan FROM berita_statistik st WHERE st.berita_id=b.id) AS jumlah_bagikan
      FROM berita b WHERE b.pengguna_id=? ORDER BY b.diperbarui_pada DESC LIMIT 100");
    $q->execute([$pengguna['id']]);
    keluaran_json(['berhasil'=>true,'pengguna'=>$pengguna,'data'=>$q->fetchAll()]);
}
if ($metode === 'POST' && $tindakan === 'simpan_berita') {
    $pengguna = wajib_masuk();
    token_aman();
    $data = data_masuk();
    $judul = teks_wajib($data, 'judul', 220);
    $slug = strtolower(trim((string)($data['alamat_ringkas'] ?? '')));
    $ringkasan = teks_wajib($data, 'ringkasan', 1000);
    $isi = teks_wajib($data, 'isi', 100000);
    $kategori = filter_var($data['kategori_id'] ?? null, FILTER_VALIDATE_INT);
    if (!$kategori || !preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug)) keluaran_json(['berhasil'=>false,'pesan'=>'Kategori atau alamat ringkas tidak valid.'],422);
    $cekKategori=$db->prepare('SELECT id FROM kategori WHERE id=?');
    $cekKategori->execute([$kategori]);
    if (!$cekKategori->fetchColumn()) keluaran_json(['berhasil'=>false,'pesan'=>'Kategori berita tidak ditemukan.'],422);
    $status = ($data['ajukan'] ?? false) ? 'menunggu' : 'draf';
    $id = filter_var($data['id'] ?? null, FILTER_VALIDATE_INT);
    if ($id) {
      $cek=$db->prepare('SELECT id FROM berita WHERE id=? AND pengguna_id=?');
      $cek->execute([$id,$pengguna['id']]);
      if (!$cek->fetchColumn()) keluaran_json(['berhasil'=>false,'pesan'=>'Artikel tidak ditemukan atau bukan milik akun ini.'],404);
      $q=$db->prepare("UPDATE berita SET kategori_id=?,judul=?,alamat_ringkas=?,ringkasan=?,isi=?,status_terbit=?,diterbitkan_pada=NULL WHERE id=? AND pengguna_id=? AND status_terbit<>'terbit'");
      try { $q->execute([$kategori,$judul,$slug,$ringkasan,$isi,$status,$id,$pengguna['id']]); }
      catch(PDOException $e) { if($e->getCode()==='23000') keluaran_json(['berhasil'=>false,'pesan'=>'Alamat ringkas sudah digunakan. Ubah alamat ringkas artikel.'],409); throw $e; }
    } else {
      $q=$db->prepare('INSERT INTO berita (pengguna_id,kategori_id,judul,alamat_ringkas,ringkasan,isi,status_terbit) VALUES (?,?,?,?,?,?,?)');
      try { $q->execute([$pengguna['id'],$kategori,$judul,$slug,$ringkasan,$isi,$status]); }
      catch(PDOException $e) { if($e->getCode()==='23000') keluaran_json(['berhasil'=>false,'pesan'=>'Alamat ringkas sudah digunakan. Ubah alamat ringkas artikel.'],409); throw $e; }
      $id=(int)$db->lastInsertId();
    }
    keluaran_json(['berhasil'=>true,'id'=>(int)$id,'status_terbit'=>$status,'pesan'=>$status==='draf'?'Draf tersimpan permanen.':'Artikel diajukan untuk pemeriksaan redaksi.'],201);
}
if ($metode === 'POST' && $tindakan === 'suka_berita') {
    $pengguna=wajib_masuk(); token_aman(); $data=data_masuk();
    $id=filter_var($data['berita_id']??null,FILTER_VALIDATE_INT);
    if(!$id) keluaran_json(['berhasil'=>false,'pesan'=>'Berita tidak valid.'],422);
    $cek=$db->prepare("SELECT id FROM berita WHERE id=? AND status_terbit='terbit'"); $cek->execute([$id]);
    if(!$cek->fetchColumn()) keluaran_json(['berhasil'=>false,'pesan'=>'Berita tidak ditemukan.'],404);
    $cek=$db->prepare('SELECT 1 FROM berita_suka WHERE berita_id=? AND pengguna_id=?'); $cek->execute([$id,$pengguna['id']]);
    if($cek->fetchColumn()) { $q=$db->prepare('DELETE FROM berita_suka WHERE berita_id=? AND pengguna_id=?'); $q->execute([$id,$pengguna['id']]); $suka=false; }
    else { $q=$db->prepare('INSERT IGNORE INTO berita_suka (berita_id,pengguna_id) VALUES (?,?)'); $q->execute([$id,$pengguna['id']]); $suka=true; }
    $q=$db->prepare('SELECT COUNT(*) FROM berita_suka WHERE berita_id=?'); $q->execute([$id]);
    keluaran_json(['berhasil'=>true,'sudah_suka'=>$suka,'jumlah_suka'=>(int)$q->fetchColumn()]);
}
if ($metode === 'POST' && $tindakan === 'komentar_berita') {
    $pengguna=wajib_masuk(); token_aman(); $data=data_masuk();
    $id=filter_var($data['berita_id']??null,FILTER_VALIDATE_INT);
    $isi=teks_wajib($data,'isi',2000);
    if(!$id) keluaran_json(['berhasil'=>false,'pesan'=>'Berita tidak valid.'],422);
    $cek=$db->prepare("SELECT id FROM berita WHERE id=? AND status_terbit='terbit'"); $cek->execute([$id]);
    if(!$cek->fetchColumn()) keluaran_json(['berhasil'=>false,'pesan'=>'Berita tidak ditemukan.'],404);
    $q=$db->prepare("INSERT INTO berita_komentar (berita_id,pengguna_id,isi,status) VALUES (?,?,?,'tampil')");
    $q->execute([$id,$pengguna['id'],$isi]);
    keluaran_json(['berhasil'=>true,'pesan'=>'Komentar tersimpan.','id'=>(int)$db->lastInsertId()],201);
}
if ($metode === 'POST' && $tindakan === 'bagikan_berita') {
    $data=data_masuk(); $id=filter_var($data['berita_id']??null,FILTER_VALIDATE_INT);
    if(!$id) keluaran_json(['berhasil'=>false,'pesan'=>'Berita tidak valid.'],422);
    $cek=$db->prepare("SELECT id FROM berita WHERE id=? AND status_terbit='terbit'"); $cek->execute([$id]);
    if(!$cek->fetchColumn()) keluaran_json(['berhasil'=>false,'pesan'=>'Berita tidak ditemukan.'],404);
    $db->prepare('INSERT INTO berita_statistik (berita_id,jumlah_bagikan) VALUES (?,1) ON DUPLICATE KEY UPDATE jumlah_bagikan=jumlah_bagikan+1')->execute([$id]);
    $q=$db->prepare('SELECT jumlah_bagikan FROM berita_statistik WHERE berita_id=?'); $q->execute([$id]);
    keluaran_json(['berhasil'=>true,'jumlah_bagikan'=>(int)$q->fetchColumn()]);
}

keluaran_json(['berhasil' => false, 'pesan' => 'Tindakan API tidak ditemukan.'], 404);

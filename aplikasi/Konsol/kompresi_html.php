<?php
declare(strict_types=1);

use PlanetBintang\Panel\Kompresor\KompresorHtml;

$akar = dirname(__DIR__, 2);
require $akar . '/vendor/autoload.php';

$masukan = $argv[1] ?? '';
$keluaran = $argv[2] ?? '';
$jenis = $argv[3] ?? 'standar';

if ($masukan === '' || $keluaran === '') {
    fwrite(STDERR, "Cara pakai: php aplikasi/Konsol/kompresi_html.php berkas_masuk.html berkas_keluar.html [ringan|standar|padat]\n");
    exit(2);
}
$jalurMasuk = realpath($masukan);
if ($jalurMasuk === false || !is_file($jalurMasuk) || !is_readable($jalurMasuk)) {
    fwrite(STDERR, "Berkas masukan tidak ditemukan atau tidak dapat dibaca.\n");
    exit(2);
}
try {
    $sumber = file_get_contents($jalurMasuk);
    if ($sumber === false) {
        throw new RuntimeException('Berkas masukan gagal dibaca.');
    }
    $kompresor = new KompresorHtml();
    $hasil = $kompresor->kompresi($sumber, $jenis);
    $folder = dirname($keluaran);
    if (!is_dir($folder) && !mkdir($folder, 0755, true) && !is_dir($folder)) {
        throw new RuntimeException('Folder keluaran tidak dapat dibuat.');
    }
    $sementara = $keluaran . '.sementara';
    if (file_put_contents($sementara, $hasil, LOCK_EX) === false || !rename($sementara, $keluaran)) {
        @unlink($sementara);
        throw new RuntimeException('Berkas keluaran gagal disimpan.');
    }
    $awal = strlen($sumber);
    $akhir = strlen($hasil);
    $hemat = $awal > 0 ? round((1 - $akhir / $awal) * 100, 2) : 0;
    fwrite(STDOUT, "Kompresi selesai: {$keluaran}\nUkuran awal: {$awal} bita\nUkuran akhir: {$akhir} bita\nPenghematan: {$hemat}%\n");
} catch (Throwable $galat) {
    fwrite(STDERR, "Kompresi gagal: " . $galat->getMessage() . "\n");
    exit(1);
}

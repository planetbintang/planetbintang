#!/usr/bin/php
<?php
declare(strict_types=1);

/*
 * Helper administratif SFTP. Pasang sebagai berkas milik root, tidak dapat
 * ditulis oleh pengguna web. Jalankan hanya melalui aturan sudoers khusus.
 */
if (PHP_SAPI !== 'cli' || function_exists('posix_geteuid') && posix_geteuid() !== 0) {
    fwrite(STDERR, "Helper wajib dijalankan melalui CLI sebagai root.\n");
    exit(10);
}

const AKAR_CHROOT = '/srv/pelanggan_sftp';
const AKAR_KUNCI = '/etc/ssh/authorized_keys';
const GRUP_SFTP = 'pb_sftp';

function gagal(string $pesan, int $kode = 1): never
{
    fwrite(STDERR, $pesan . "\n");
    exit($kode);
}

function jalankan(array $argumen, ?string $masukan = null): string
{
    $deskriptor = [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']];
    $p = proc_open($argumen, $deskriptor, $pipa, null, ['PATH' => '/usr/sbin:/usr/bin:/sbin:/bin']);
    if (!is_resource($p)) {
        gagal('Tidak dapat menjalankan utilitas sistem.');
    }
    if ($masukan !== null) {
        fwrite($pipa[0], $masukan);
    }
    fclose($pipa[0]);
    $keluar = stream_get_contents($pipa[1]);
    fclose($pipa[1]);
    $galat = stream_get_contents($pipa[2]);
    fclose($pipa[2]);
    $kode = proc_close($p);
    if ($kode !== 0) {
        gagal('Perintah sistem gagal: ' . substr(trim($galat), 0, 300), 20);
    }
    return trim((string)$keluar);
}

$isi = stream_get_contents(STDIN);
$data = json_decode((string)$isi, true);
if (!is_array($data) || !in_array(($data['operasi'] ?? ''), ['buat','cabut','putar'], true)) {
    gagal('Muatan operasi tidak sah.', 11);
}
$operasi=(string)$data['operasi'];
$nama=(string)($data['pengguna']??'');
if (!preg_match('/^pb_sftp_[1-9][0-9]{0,17}$/', $nama)) gagal('Nama pengguna sistem tidak sah.',12);
if ($operasi==='cabut') {
 $akarKunciNyata=realpath(AKAR_KUNCI);
 if($akarKunciNyata!==AKAR_KUNCI || !is_dir(AKAR_KUNCI) || fileowner(AKAR_KUNCI)!==0 || (fileperms(AKAR_KUNCI)&0022)!==0) gagal('Direktori kunci tidak memenuhi kebijakan keamanan.',29);
 $kunciPath=AKAR_KUNCI.'/'.$nama;
 if (is_link($kunciPath) || (file_exists($kunciPath) && (!is_file($kunciPath) || fileowner($kunciPath)!==0))) gagal('Berkas kunci tidak aman untuk dicabut.',27);
 if (is_file($kunciPath) && !unlink($kunciPath)) gagal('Kunci SFTP tidak dapat dicabut.',28);
 echo json_encode(['status'=>'nonaktif','pengguna'=>$nama],JSON_UNESCAPED_SLASHES|JSON_THROW_ON_ERROR);
 exit;
}
$kunci = trim((string)($data['kunci_publik'] ?? ''));
if (!preg_match('/^pb_sftp_[1-9][0-9]{0,17}$/', $nama)) {
    gagal('Nama pengguna sistem tidak sah.', 12);
}
if (strlen($kunci) > 16384 || !preg_match('/^(ssh-ed25519|ssh-rsa|ecdsa-sha2-nistp256|ecdsa-sha2-nistp384|ecdsa-sha2-nistp521) [A-Za-z0-9+\/=]+(?: .*)?$/', $kunci)) {
    gagal('Format kunci publik SSH tidak didukung atau tidak sah.', 13);
}
if (!is_dir(AKAR_CHROOT) || !is_dir(AKAR_KUNCI)) {
    gagal('Akar chroot dan direktori kunci harus dibuat administrator terlebih dahulu.', 14);
}
foreach ([AKAR_CHROOT, AKAR_KUNCI] as $jalur) {
    $nyata = realpath($jalur);
    $izin = fileperms($jalur);
    if ($nyata !== $jalur || $izin === false || (($izin & 0022) !== 0) || fileowner($jalur) !== 0) {
        gagal('Direktori helper harus kanonis dan tidak dapat ditulis grup/publik.', 15);
    }
}
$grup = posix_getgrnam(GRUP_SFTP);
if ($grup === false) {
    jalankan(['/usr/sbin/groupadd', '--system', GRUP_SFTP]);
    $grup = posix_getgrnam(GRUP_SFTP);
}
if ($grup === false) {
    gagal('Grup SFTP tidak dapat disiapkan.', 16);
}
$chroot = AKAR_CHROOT . '/' . $nama;
$dataDir = $chroot . '/data';
if (!is_dir($chroot) && !mkdir($chroot, 0755, true)) {
    gagal('Direktori chroot tidak dapat dibuat.', 17);
}
if (!is_dir($dataDir) && !mkdir($dataDir, 0750, true)) {
    gagal('Direktori data SFTP tidak dapat dibuat.', 18);
}
$akunSistem = posix_getpwnam($nama);
if ($akunSistem === false) {
    $nomorAkun=(int)substr($nama, strlen('pb_sftp_'));
    if($nomorAkun<1 || $nomorAkun>2147473647) gagal('Nomor akun SFTP tidak sah.', 26);
    $uid=10000+$nomorAkun;
    jalankan(['/usr/sbin/useradd', '--no-create-home', '--uid', (string)$uid, '--home-dir', '/data', '--shell', '/usr/sbin/nologin', '--gid', GRUP_SFTP, $nama]);
    $akunSistem = posix_getpwnam($nama);
}
if ($akunSistem === false) {
    gagal('Identitas sistem SFTP tidak dapat dibuat.', 19);
}
if ((int)$akunSistem['uid'] < 10000 || (int)$akunSistem['gid'] !== (int)$grup['gid']) {
    gagal('UID/GID akun SFTP berada di luar rentang khusus.', 21);
}
if (!chown($chroot, 0) || !chgrp($chroot, 0) || !chmod($chroot, 0755)) {
    gagal('Hak direktori chroot tidak dapat dikunci.', 22);
}
if (!chown($dataDir, $nama) || !chgrp($dataDir, GRUP_SFTP) || !chmod($dataDir, 0750)) {
    gagal('Hak direktori data tidak dapat diterapkan.', 23);
}
$kunciPath = AKAR_KUNCI . '/' . $nama;
$sementara = $kunciPath . '.baru';
if (file_put_contents($sementara, $kunci . "\n", LOCK_EX) === false) {
    gagal('Kunci publik tidak dapat ditulis.', 24);
}
if (!chown($sementara, 0) || !chgrp($sementara, 0) || !chmod($sementara, 0600) || !rename($sementara, $kunciPath)) {
    @unlink($sementara);
    gagal('Kunci publik tidak dapat diamankan.', 25);
}
echo json_encode(['status' => 'aktif', 'chroot' => $chroot], JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);

<?php
declare(strict_types=1);
if(PHP_SAPI!=='cli'){http_response_code(403);exit("Akses hanya melalui terminal.\n");}
require dirname(__DIR__,2).'/vendor/autoload.php';
Dotenv\Dotenv::createImmutable(dirname(__DIR__,2))->safeLoad();
$pdo=PlanetBintang\Panel\Inti\PangkalanData::koneksi();
$nama=trim((string)readline('Nama pemilik: '));
$email=filter_var(trim((string)readline('Email pemilik: ')),FILTER_VALIDATE_EMAIL);
$kata=readline('Kata sandi kuat: ');
if($nama===''||!$email||strlen($kata)<14){fwrite(STDERR,"Nama, email sah, dan kata sandi minimal 14 karakter diperlukan.\n");exit(1);}
$q=$pdo->prepare("INSERT INTO pengguna(nama,email,kata_sandi,peran,status) VALUES(?,?,?,'pemilik','aktif')");
$q->execute([$nama,$email,password_hash($kata,PASSWORD_ARGON2ID)]);
echo "Akun pemilik berhasil dibuat. Simpan kredensial secara aman.\n";

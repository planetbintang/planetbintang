<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Pengendali;
use PDO;
use PlanetBintang\Panel\Inti\Tanggapan;
final class PengendaliMasuk {
 public function __construct(private PDO $pdo){}
 public function masuk():never{$email=filter_var($_POST['email']??'',FILTER_VALIDATE_EMAIL);if(!$email)Tanggapan::gagal('Alamat surel tidak sah.');$q=$this->pdo->prepare('SELECT id,nama,email,kata_sandi,peran,status FROM pengguna WHERE email=? LIMIT 1');$q->execute([$email]);$u=$q->fetch();if(!$u||$u['status']!=='aktif'||!password_verify((string)($_POST['kata_sandi']??''),$u['kata_sandi']))Tanggapan::gagal('Kredensial tidak sesuai.',401);session_regenerate_id(true);unset($u['kata_sandi']);$_SESSION['pengguna']=$u;Tanggapan::json(['berhasil'=>true,'tujuan'=>'/']);}
 public function keluar():never{$_SESSION=[];session_destroy();Tanggapan::json(['berhasil'=>true]);}
}

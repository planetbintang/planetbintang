<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Pengendali;
use PDO;
use Throwable;
use PlanetBintang\Panel\Inti\Keamanan;
use PlanetBintang\Panel\Inti\Tanggapan;
final class PengendaliPengguna {
 public function __construct(private PDO $pdo){}
 public function proses():never {
  $admin=Keamanan::wajibPeran(['pemilik','administrator']);
  if(($_SERVER['REQUEST_METHOD']??'GET')==='GET'){$q=$this->pdo->query('SELECT id,nama,email,peran,status,dibuat_pada FROM pengguna ORDER BY id DESC LIMIT 300');Tanggapan::json(['data'=>$q->fetchAll()]);}
  if(($_SERVER['REQUEST_METHOD']??'')!=='POST')Tanggapan::gagal('Metode tidak didukung.',405);
  Keamanan::periksaToken();$nama=trim((string)($_POST['nama']??''));$email=filter_var($_POST['email']??'',FILTER_VALIDATE_EMAIL);$sandi=(string)($_POST['kata_sandi']??'');$peran=(string)($_POST['peran']??'pelanggan');$status=(string)($_POST['status']??'aktif');
  if($nama===''||strlen($nama)>120||!$email)Tanggapan::gagal('Nama atau alamat surel tidak sah.');
  if(strlen($sandi)<12)Tanggapan::gagal('Kata sandi harus memiliki minimal 12 karakter.');
  if(!in_array($peran,['administrator','reseller','operator','pelanggan','pemantau'],true)||!in_array($status,['aktif','nonaktif','menunggu'],true))Tanggapan::gagal('Peran atau status tidak sah.');
  if($peran==='administrator'&&$admin['peran']!=='pemilik')Tanggapan::gagal('Hanya pemilik panel yang dapat membuat administrator.',403);
  try{$q=$this->pdo->prepare('INSERT INTO pengguna(nama,email,kata_sandi,peran,status) VALUES(?,?,?,?,?)');$q->execute([$nama,$email,password_hash($sandi,PASSWORD_ARGON2ID),$peran,$status]);$id=(int)$this->pdo->lastInsertId();$a=$this->pdo->prepare('INSERT INTO catatan_audit(pengguna_id,aksi,rincian,alamat_ip) VALUES(?,?,?,?)');$a->execute([$admin['id'],'buat_pengguna',json_encode(['id'=>$id,'email'=>$email,'peran'=>$peran],JSON_UNESCAPED_UNICODE),$_SERVER['REMOTE_ADDR']??null]);Tanggapan::json(['berhasil'=>true,'id'=>$id],201);}catch(Throwable $e){error_log($e->getMessage());Tanggapan::gagal('Akun tidak dapat dibuat. Alamat surel mungkin sudah digunakan.',409);}
 }
}

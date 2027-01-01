<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Layanan;
use PDO;
use RuntimeException;
use PlanetBintang\Panel\Inti\KunciRahasia;
final class AdaptorMySql {
 private string $host;private int $port;private string $pengguna;private string $sandi;private string $awalan;private string $hostAkun;
 public function __construct(private PDO $panel) {
  $this->host=(string)($_ENV['MYSQL_PROVISION_HOST']??'');$this->port=(int)($_ENV['MYSQL_PROVISION_PORT']??3306);
  $this->pengguna=(string)($_ENV['MYSQL_PROVISION_USER']??'');$this->sandi=(string)($_ENV['MYSQL_PROVISION_PASS']??'');
  $this->awalan=(string)($_ENV['MYSQL_DATABASE_PREFIX']??'pb_');$this->hostAkun=(string)($_ENV['MYSQL_CUSTOMER_HOST']??'localhost');
 }
 public function tersedia():bool {
  return $this->host!==''&&$this->pengguna!==''&&$this->port>0&&$this->port<=65535&&preg_match('/^[a-z][a-z0-9_]{0,15}$/',$this->awalan)===1&&$this->hostAkun!==''&&extension_loaded('pdo_mysql')&&extension_loaded('sodium')&&$this->kunciSiap();
 }
 private function kunciSiap():bool {
  $k=base64_decode((string)($_ENV['PANEL_ENCRYPTION_KEY']??''),true);
  return $k!==false&&strlen($k)===SODIUM_CRYPTO_SECRETBOX_KEYBYTES;
 }
 public function buat(int $id,int $uid):array {
  if(!$this->tersedia())throw new RuntimeException('Konfigurasi provisioning MySQL belum lengkap.');
  $q=$this->panel->prepare("SELECT b.id,b.pengguna_id FROM basis_data b WHERE b.id=? AND b.pengguna_id=? AND b.status='aktif'");
  $q->execute([$id,$uid]);if(!$q->fetch(PDO::FETCH_ASSOC))throw new RuntimeException('Basis data panel tidak ditemukan atau tidak dimiliki pelanggan.');
  $nama=$this->awalan.$uid.'_'.$id;
  if(strlen($nama)>64||!preg_match('/^[a-zA-Z0-9_]+$/',$nama))throw new RuntimeException('Nama basis data hasil pembentukan tidak sah.');
  $akun='pb'.substr(hash('sha256',$uid.':'.$id),0,30);$sandi=bin2hex(random_bytes(24));
  $pdo=new PDO('mysql:host='.$this->host.';port='.$this->port.';charset=utf8mb4',$this->pengguna,$this->sandi,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_EMULATE_PREPARES=>false]);
  $kutip=chr(96);$qNama=$kutip.str_replace($kutip,$kutip.$kutip,$nama).$kutip;$qAkun=$pdo->quote($akun);
  $tujuan=$qAkun.'@'.$pdo->quote($this->hostAkun);
  $pdo->exec('CREATE DATABASE IF NOT EXISTS '.$qNama.' CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
  $pdo->exec('CREATE USER IF NOT EXISTS '.$tujuan.' IDENTIFIED BY '.$pdo->quote($sandi));
  $pdo->exec('ALTER USER '.$tujuan.' IDENTIFIED BY '.$pdo->quote($sandi));
  $pdo->exec('GRANT ALL PRIVILEGES ON '.$qNama.'.* TO '.$tujuan);
  $simpan=$this->panel->prepare("INSERT INTO akses_basis_data(basis_data_id,nama_peladen,nama_basis_data,nama_pengguna,sandi_terenkripsi,status) VALUES(?,?,?,?,?,'aktif') ON DUPLICATE KEY UPDATE nama_peladen=VALUES(nama_peladen),nama_basis_data=VALUES(nama_basis_data),nama_pengguna=VALUES(nama_pengguna),sandi_terenkripsi=VALUES(sandi_terenkripsi),status='aktif'");
  $simpan->execute([$id,$this->host,$nama,$akun,KunciRahasia::enkripsi($sandi)]);
  return ['status'=>'selesai','basis_data'=>$nama,'pengguna_basis_data'=>$akun,'pesan'=>'Basis data dan pengguna terisolasi berhasil diprovisikan.'];
 }
}

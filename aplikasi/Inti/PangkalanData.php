<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Inti;
use PDO;
final class PangkalanData {
 public static function koneksi():PDO {
  static $pdo=null;if($pdo)return $pdo;
  $dsn=sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',$_ENV['DB_HOST']??'127.0.0.1',$_ENV['DB_PORT']??'3306',$_ENV['DB_NAME']??'pb_panel');
  return $pdo=new PDO($dsn,$_ENV['DB_USER']??'',$_ENV['DB_PASS']??'',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]);
 }
}

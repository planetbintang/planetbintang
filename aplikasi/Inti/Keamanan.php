<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Inti;
final class Keamanan {
 public static function token():string{if(empty($_SESSION['token']))$_SESSION['token']=bin2hex(random_bytes(32));return $_SESSION['token'];}
 public static function periksaToken():void{if(!hash_equals(self::token(),(string)($_SERVER['HTTP_X_CSRF_TOKEN']??$_POST['_token']??'')))Tanggapan::gagal('Token keamanan tidak sah.',419);}
 public static function wajibMasuk():array{$u=$_SESSION['pengguna']??null;if(!$u)Tanggapan::gagal('Sesi masuk diperlukan.',401);return $u;}
 public static function wajibPeran(array $peran):array{$u=self::wajibMasuk();if(!in_array($u['peran']??'', $peran,true))Tanggapan::gagal('Akses tidak diizinkan.',403);return $u;}
}

<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Inti;
final class KunciRahasia {
 public static function enkripsi(string $nilai):string {
  $kunci=self::kunci();$nonce=random_bytes(SODIUM_CRYPTO_SECRETBOX_NONCEBYTES);
  return base64_encode($nonce.sodium_crypto_secretbox($nilai,$nonce,$kunci));
 }
 public static function dekripsi(string $nilai):string {
  $data=base64_decode($nilai,true);if($data===false||strlen($data)<=SODIUM_CRYPTO_SECRETBOX_NONCEBYTES)throw new \RuntimeException('Data rahasia tersimpan tidak sah.');
  $nonce=substr($data,0,SODIUM_CRYPTO_SECRETBOX_NONCEBYTES);$isi=sodium_crypto_secretbox_open(substr($data,SODIUM_CRYPTO_SECRETBOX_NONCEBYTES),$nonce,self::kunci());
  if($isi===false)throw new \RuntimeException('Kunci enkripsi tidak cocok dengan data rahasia.');
  return $isi;
 }
 private static function kunci():string {
  $teks=(string)($_ENV['PANEL_ENCRYPTION_KEY']??'');$kunci=base64_decode($teks,true);
  if($kunci===false||strlen($kunci)!==SODIUM_CRYPTO_SECRETBOX_KEYBYTES)throw new \RuntimeException('PANEL_ENCRYPTION_KEY harus berupa base64 dari kunci 32 bita.');
  return $kunci;
 }
}

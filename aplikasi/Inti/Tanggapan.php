<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Inti;
final class Tanggapan {
 public static function json(array $data,int $kode=200):never{http_response_code($kode);header('Content-Type: application/json; charset=utf-8');header('Cache-Control: no-store');echo json_encode($data,JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE);exit;}
 public static function gagal(string $pesan,int $kode=400):never{self::json(['berhasil'=>false,'pesan'=>$pesan],$kode);}
}

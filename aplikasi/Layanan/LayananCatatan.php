<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Layanan;
use PDO;
final class LayananCatatan {
 public function __construct(private PDO $pdo){}
 public function daftar(int $batas=100):array{$batas=max(1,min(500,$batas));return $this->pdo->query('SELECT a.*,p.nama AS nama_pengguna FROM catatan_audit a LEFT JOIN pengguna p ON p.id=a.pengguna_id ORDER BY a.id DESC LIMIT '.$batas)->fetchAll();}
}

<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Layanan;
use PDO;
final class LayananAntrean {
 public function __construct(private PDO $pdo){}
 public function kirim(string $jenis,array $muatan,int $peminta):int{$q=$this->pdo->prepare("INSERT INTO antrean_pekerjaan(jenis,muatan,status,dibuat_oleh) VALUES(?,?,'menunggu',?)");$q->execute([$jenis,json_encode($muatan,JSON_UNESCAPED_UNICODE),$peminta]);return (int)$this->pdo->lastInsertId();}
}

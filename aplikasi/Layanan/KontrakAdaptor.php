<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Layanan;
interface KontrakAdaptor {
 public function tersedia():bool;
 public function jalankan(string $operasi,array $masukan):array;
}

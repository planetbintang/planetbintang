<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Layanan;
final class PengelolaAdaptor {
 private array $adaptor=[];
 public function daftarkan(string $nama,KontrakAdaptor $adaptor):void{if(!preg_match('/^[a-z][a-z0-9_]{1,40}$/',$nama))throw new \InvalidArgumentException('Nama adaptor tidak sah.');$this->adaptor[$nama]=$adaptor;}
 public function jalankan(string $nama,string $operasi,array $masukan):array{if(!isset($this->adaptor[$nama]))throw new \RuntimeException('Adaptor belum terdaftar.');$a=$this->adaptor[$nama];if(!$a->tersedia())throw new \RuntimeException('Layanan adaptor tidak tersedia.');return $a->jalankan($operasi,$masukan);}
}

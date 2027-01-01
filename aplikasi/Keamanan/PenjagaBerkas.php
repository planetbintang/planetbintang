<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Keamanan;
final class PenjagaBerkas {
 public static function diDalamAkar(string $akar,string $relatif):string{$dasar=realpath($akar);if(!$dasar||$relatif===''||str_contains($relatif,"\0"))throw new \InvalidArgumentException('Lokasi tidak sah.');$target=realpath($dasar.DIRECTORY_SEPARATOR.$relatif);if($target===false){$induk=realpath(dirname($dasar.DIRECTORY_SEPARATOR.$relatif));if(!$induk||(!str_starts_with($induk,$dasar.DIRECTORY_SEPARATOR)&&$induk!==$dasar))throw new \RuntimeException('Akses di luar direktori dihalangi.');return $induk.DIRECTORY_SEPARATOR.basename($relatif);}if(!str_starts_with($target,$dasar.DIRECTORY_SEPARATOR)&&$target!==$dasar)throw new \RuntimeException('Akses di luar direktori dihalangi.');return $target;}
}

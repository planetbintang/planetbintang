<?php
declare(strict_types=1);
use PlanetBintang\Panel\Kompresor\KompresorTwig;
$akar=dirname(__DIR__,2);
require $akar.'/vendor/autoload.php';
try{
 $kompresor=new KompresorTwig($akar);
 $html=$kompresor->hasilkanDasbor($akar);
 $tujuan=$akar.'/public/dashboard.html';
 $kompresor->simpan($html,$tujuan);
 $ukuran=strlen($html);
 fwrite(STDOUT,"Dasbor HTML berhasil dibuat: public/dashboard.html\nUkuran hasil: ".number_format($ukuran,0,',','.')." bita\n");
}catch(Throwable $e){fwrite(STDERR,"Kompresi gagal: ".$e->getMessage()."\n");exit(1);}

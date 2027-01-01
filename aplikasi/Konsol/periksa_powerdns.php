<?php
declare(strict_types=1);
use PlanetBintang\Panel\Inti\PangkalanData;
use PlanetBintang\Panel\Layanan\AdaptorPowerDns;
require dirname(__DIR__,2).'/vendor/autoload.php';
Dotenv\Dotenv::createImmutable(dirname(__DIR__,2))->safeLoad();

try{
 $adaptor=new AdaptorPowerDns(PangkalanData::koneksi());
 if(!$adaptor->tersedia())throw new RuntimeException('Konfigurasi PowerDNS belum lengkap. Periksa POWERDNS_API_URL, POWERDNS_API_KEY, POWERDNS_SERVER_ID, dan POWERDNS_NAMESERVERS.');
 $hasil=$adaptor->jalankan('periksa',[]);
 echo json_encode(['berhasil'=>true,'hasil'=>$hasil],JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE).PHP_EOL;
}catch(Throwable $e){fwrite(STDERR,'Pemeriksaan PowerDNS gagal: '.$e->getMessage().PHP_EOL);exit(1);}

<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Layanan;
use PDO;
use RuntimeException;
final class AdaptorPowerDns implements KontrakAdaptor {
 private string $dasar;
 private string $kunci;
 private string $sandiWeb;
 private string $peladen;
 private array $nameserver;
 public function __construct(private PDO $pdo) {
  $this->dasar=rtrim((string)($_ENV['POWERDNS_API_URL']??''),'/');
  $this->kunci=(string)($_ENV['POWERDNS_API_KEY']??'');
  $this->sandiWeb=(string)($_ENV['POWERDNS_WEB_PASSWORD']??'');
  $this->peladen=(string)($_ENV['POWERDNS_SERVER_ID']??'localhost');
  $this->nameserver=array_values(array_unique(array_filter(array_map(fn($nama)=>rtrim(strtolower(trim($nama)),'.').'.',explode(',',(string)($_ENV['POWERDNS_NAMESERVERS']??'')))));
 }
 public function tersedia():bool {
  if($this->dasar===''||$this->kunci===''||$this->peladen===''||!str_starts_with($this->dasar,'https://')||count($this->nameserver)<2||!filter_var(ini_get('allow_url_fopen'),FILTER_VALIDATE_BOOL)||!extension_loaded('openssl'))return false;
  foreach($this->nameserver as $nama)if(filter_var(rtrim($nama,'.'),FILTER_VALIDATE_DOMAIN,FILTER_FLAG_HOSTNAME)===false)return false;
  return true;
 }
 public function jalankan(string $operasi,array $masukan):array {
  if(!$this->tersedia())throw new RuntimeException('Konfigurasi PowerDNS belum lengkap atau bukan HTTPS.');
  return match($operasi){
   'dns_buat','dns_ubah','dns_hapus'=>$this->sinkronkan((int)($masukan['domain_id']??0),$masukan),
   'periksa'=>$this->periksa(),
   'dnssec_aktifkan'=>$this->aturDnssec((int)($masukan['domain_id']??0),true),
   'dnssec_nonaktifkan'=>$this->aturDnssec((int)($masukan['domain_id']??0),false),
   default=>throw new RuntimeException('Operasi PowerDNS tidak dikenal.')
  };
 }
 private function periksa():array {$r=$this->permintaan('GET','/servers/'.rawurlencode($this->peladen));return ['status'=>'terhubung','server'=>$r['id']??$this->peladen,'versi'=>$r['version']??null];}
 private function sinkronkan(int $domainId,array $muatan):array {
  if($domainId<1)throw new RuntimeException('ID domain DNS tidak sah.');
  $q=$this->pdo->prepare('SELECT nama FROM domain WHERE id=?');$q->execute([$domainId]);$domain=(string)$q->fetchColumn();if($domain==='')throw new RuntimeException('Domain untuk sinkronisasi DNS tidak ditemukan.');
  $zona=$this->namaFqdn($domain);$rrsets=$this->ambilRrsets($domainId);
  $jalur='/servers/'.rawurlencode($this->peladen).'/zones/'.rawurlencode($zona);
  try{$this->permintaan('GET',$jalur);}
  catch(RuntimeException $e){if(!str_contains($e->getMessage(),'HTTP 404'))throw $e;$this->permintaan('POST','/servers/'.rawurlencode($this->peladen).'/zones',['name'=>$zona,'kind'=>'Native','nameservers'=>$this->nameserver,'api_rectify'=>true]);}
  $this->permintaan('PUT',$jalur,['api_rectify'=>true]);
  $perubahan=[];
  $operasi=(string)($muatan['operasi']??'');
  $catatanLama=$operasi==='dns_hapus'?($muatan['catatan']??null):($muatan['catatan_lama']??null);
  if(is_array($catatanLama)&&isset($catatanLama['nama'],$catatanLama['jenis'])){
   $namaLama=$this->namaFqdn((string)$catatanLama['nama']);$jenisLama=strtoupper((string)$catatanLama['jenis']);
   $catatanBaru=$muatan['catatan']??[];$namaBaru=isset($catatanBaru['nama'])?$this->namaFqdn((string)$catatanBaru['nama']):null;$jenisBaru=strtoupper((string)($catatanBaru['jenis']??''));
   if($operasi==='dns_hapus'||$namaLama!==$namaBaru||$jenisLama!==$jenisBaru)$perubahan[]=['name'=>$namaLama,'type'=>$jenisLama,'changetype'=>'DELETE','records'=>[]];
  }
  foreach($rrsets as $rr)$perubahan[]=$rr;
  if($perubahan)$this->permintaan('PATCH',$jalur,['rrsets'=>$perubahan]);
  return ['status'=>'selesai','zona'=>$zona,'jumlah_rrset'=>count($rrsets),'server'=>$this->peladen];
 }
 private function ambilRrsets(int $domainId):array {
  $q=$this->pdo->prepare('SELECT nama,jenis,nilai,ttl,prioritas FROM zona_dns WHERE domain_id=? ORDER BY nama,jenis,id');$q->execute([$domainId]);$kelompok=[];
  foreach($q->fetchAll(PDO::FETCH_ASSOC) as $r){
   $nama=$this->namaFqdn((string)$r['nama']);$jenis=strtoupper((string)$r['jenis']);$k=$nama.'|'.$jenis;
   if(!isset($kelompok[$k]))$kelompok[$k]=['name'=>$nama,'type'=>$jenis,'changetype'=>'REPLACE','ttl'=>(int)$r['ttl'],'records'=>[]];
   $isi=trim((string)$r['nilai']);
   if(in_array($jenis,['CNAME','NS'],true))$isi=$this->namaFqdn($isi);
   if($jenis==='MX')$isi=(int)$r['prioritas'].' '.$this->namaFqdn($isi);
   if($jenis==='SRV'&&preg_match('/^(\\d+)\\s+(\\d+)\\s+(.+)$/',$isi,$srv))$isi=(int)$r['prioritas'].' '.$srv[1].' '.$srv[2].' '.$this->namaFqdn($srv[3]);
   if($jenis==='TXT'&&!str_starts_with($isi,'"'))$isi='"'.str_replace(['\\','"'],['\\\\','\\"'],$isi).'"';
   $kelompok[$k]['records'][]=['content'=>$isi,'disabled'=>false];
  }
  return array_values($kelompok);
 }
 private function aturDnssec(int $domainId,bool $aktif):array {
  $q=$this->pdo->prepare('SELECT nama FROM domain WHERE id=?');$q->execute([$domainId]);$domain=(string)$q->fetchColumn();if($domain==='')throw new RuntimeException('Domain DNS tidak ditemukan.');
  $zona=$this->namaFqdn($domain);$jalur='/servers/'.rawurlencode($this->peladen).'/zones/'.rawurlencode($zona);
  try{$this->permintaan('GET',$jalur);}catch(RuntimeException $e){if(!str_contains($e->getMessage(),'HTTP 404'))throw $e;$this->permintaan('POST','/servers/'.rawurlencode($this->peladen).'/zones',['name'=>$zona,'kind'=>'Native','nameservers'=>$this->nameserver,'api_rectify'=>true]);}
  $this->permintaan('PUT',$jalur,['dnssec'=>$aktif,'api_rectify'=>true]);
  $kunci=$this->permintaan('GET',$jalur.'/cryptokeys');
  $publik=[];foreach($kunci as $item){$publik[]=['id'=>$item['id']??null,'tipe'=>$item['keytype']??null,'aktif'=>$item['active']??false,'diterbitkan'=>$item['published']??false,'dnskey'=>$item['dnskey']??null,'ds'=>$item['ds']??[],'cds'=>$item['cds']??[],'algoritma'=>$item['algorithm']??null,'bit'=>$item['bits']??null];}
  return ['status'=>'selesai','zona'=>$zona,'dnssec'=>$aktif,'kunci_publik'=>$publik,'catatan'=>$aktif?'Pasang DS dari kunci aktif pada registrar dan verifikasi rantai DNSSEC.':'Pastikan DS pada registrar telah dihapus dan propagasi parent zone selesai sebelum menganggap DNSSEC nonaktif.'];
 }
 private function namaFqdn(string $nama):string {$nama=strtolower(trim($nama));return rtrim($nama,'.').'.';}
 private function permintaan(string $metode,string $jalur,?array $isi=null):array {
  $url=$this->dasar.'/api/v1'.$jalur;$kepala="X-API-Key: ".$this->kunci."\r\nAccept: application/json\r\n";if($this->sandiWeb!=='')$kepala.='Authorization: Basic '.base64_encode('pbpanel:'.$this->sandiWeb)."\r\n";
  $opsi=['http'=>['method'=>$metode,'header'=>$kepala.($isi!==null?"Content-Type: application/json\r\n":''),'timeout'=>12,'ignore_errors'=>true,'protocol_version'=>1.1]];
  if($isi!==null)$opsi['http']['content']=json_encode($isi,JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
  $konteks=stream_context_create($opsi);$jawaban=@file_get_contents($url,false,$konteks);$status=0;
  foreach($http_response_header??[] as $h)if(preg_match('/^HTTP\/\S+\s+(\d{3})/',$h,$m))$status=(int)$m[1];
  if($jawaban===false&&$status===0)throw new RuntimeException('PowerDNS tidak dapat dijangkau melalui HTTPS.');
  if($status<200||$status>=300)throw new RuntimeException('PowerDNS mengembalikan HTTP '.$status.': '.substr((string)$jawaban,0,500));
  if($jawaban===''||$jawaban===false)return [];
  $hasil=json_decode($jawaban,true);return is_array($hasil)?$hasil:[];
 }
}
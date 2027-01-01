<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Pengendali;
use PDO;
use Throwable;
use PlanetBintang\Panel\Inti\Keamanan;
use PlanetBintang\Panel\Inti\Tanggapan;
final class PengendaliDns {
 private const JENIS=['A','AAAA','CNAME','MX','TXT','NS','SRV','CAA'];
 public function __construct(private PDO $pdo){}
 public function proses():never {
  $u=Keamanan::wajibMasuk();$metode=$_SERVER['REQUEST_METHOD']??'GET';
  if($metode==='GET')$this->daftar($u);
  if($metode!=='POST')Tanggapan::gagal('Metode DNS tidak didukung.',405);
  Keamanan::periksaToken();Keamanan::wajibPeran(['pemilik','administrator','reseller','pelanggan']);$m=$_POST;
  if(str_contains($_SERVER['CONTENT_TYPE']??'','application/json')){$x=json_decode(file_get_contents('php://input'),true);if(is_array($x))$m=$x;}
  match((string)($m['aksi']??'buat')){'buat'=>$this->buat($u,$m),'ubah'=>$this->ubah($u,$m),'hapus'=>$this->hapus($u,$m),'dnssec_aktifkan'=>$this->aturDnssec($u,$m,true),'dnssec_nonaktifkan'=>$this->aturDnssec($u,$m,false),default=>Tanggapan::gagal('Operasi DNS tidak dikenal.',400)};
 }
 private function daftar(array $u):never {
  $q=$this->pdo->prepare('SELECT id,nama,status FROM domain WHERE pengguna_id=? ORDER BY nama');$q->execute([(int)$u['id']]);$domains=$q->fetchAll(PDO::FETCH_ASSOC);$id=(int)($_GET['domain_id']??0);$data=[];
  if($id){$this->wajibDomain($id,(int)$u['id']);$r=$this->pdo->prepare('SELECT id,domain_id,nama,jenis,nilai,ttl,prioritas FROM zona_dns WHERE domain_id=? ORDER BY nama,jenis,id');$r->execute([$id]);$data=$r->fetchAll(PDO::FETCH_ASSOC);}
  $pekerjaan=[];if($id){$p=$this->pdo->prepare("SELECT id,status,dibuat_pada,mulai_pada,selesai_pada,hasil,JSON_UNQUOTE(JSON_EXTRACT(muatan,'$.operasi')) AS operasi FROM antrean_pekerjaan WHERE jenis='terapkan_dns' AND JSON_UNQUOTE(JSON_EXTRACT(muatan,'$.domain_id'))=? ORDER BY id DESC LIMIT 20");$p->execute([(string)$id]);$pekerjaan=$p->fetchAll(PDO::FETCH_ASSOC);}
  Tanggapan::json(['domain'=>$domains,'domain_terpilih'=>$id,'data'=>$data,'pekerjaan'=>$pekerjaan]);
 }
 private function buat(array $u,array $m):never {
  $id=(int)($m['domain_id']??0);$d=$this->wajibDomain($id,(int)$u['id']);$r=$this->normalisasiAman($m,$d['nama']);$this->pdo->beginTransaction();
  try{$l=$this->pdo->prepare('SELECT id FROM domain WHERE id=? FOR UPDATE');$l->execute([$id]);$this->validasiKonflik($id,$r,0);$q=$this->pdo->prepare('INSERT INTO zona_dns(domain_id,nama,jenis,nilai,ttl,prioritas) VALUES(?,?,?,?,?,?)');$q->execute([$id,$r['nama'],$r['jenis'],$r['nilai'],$r['ttl'],$r['prioritas']]);$catatan=(int)$this->pdo->lastInsertId();$this->antrekan($id,'buat',$catatan,$r,(int)$u['id']);$this->audit((int)$u['id'],'dns_buat',['domain'=>$d['nama'],'catatan_id'=>$catatan]);$this->pdo->commit();Tanggapan::json(['berhasil'=>true,'id'=>$catatan,'status_penerapan'=>'menunggu_adaptor'],201);
  }catch(Throwable $e){$this->gagalTransaksi($e,'Catatan DNS gagal disimpan.');}
 }
 private function ubah(array $u,array $m):never {
  $id=(int)($m['id']??0);$domain=(int)($m['domain_id']??0);if($id<1)Tanggapan::gagal('ID catatan DNS tidak sah.');$d=$this->wajibDomain($domain,(int)$u['id']);$r=$this->normalisasiAman($m,$d['nama']);$this->pdo->beginTransaction();
  try{$l=$this->pdo->prepare('SELECT id FROM domain WHERE id=? FOR UPDATE');$l->execute([$domain]);$c=$this->pdo->prepare('SELECT id,nama,jenis,nilai,ttl,prioritas FROM zona_dns WHERE id=? AND domain_id=? FOR UPDATE');$c->execute([$id,$domain]);$lama=$c->fetch(PDO::FETCH_ASSOC);if(!$lama)throw new \DomainException('Catatan DNS tidak ditemukan pada domain ini.');$this->validasiKonflik($domain,$r,$id);$q=$this->pdo->prepare('UPDATE zona_dns SET nama=?,jenis=?,nilai=?,ttl=?,prioritas=? WHERE id=? AND domain_id=?');$q->execute([$r['nama'],$r['jenis'],$r['nilai'],$r['ttl'],$r['prioritas'],$id,$domain]);$this->antrekan($domain,'ubah',$id,$r,(int)$u['id'],$lama);$this->audit((int)$u['id'],'dns_ubah',['domain'=>$d['nama'],'catatan_id'=>$id]);$this->pdo->commit();Tanggapan::json(['berhasil'=>true,'status_penerapan'=>'menunggu_adaptor']);
  }catch(Throwable $e){$this->gagalTransaksi($e,'Perubahan catatan DNS gagal disimpan.');}
 }
 private function hapus(array $u,array $m):never {
  $id=(int)($m['id']??0);$domain=(int)($m['domain_id']??0);if($id<1)Tanggapan::gagal('ID catatan DNS tidak sah.');$d=$this->wajibDomain($domain,(int)$u['id']);$this->pdo->beginTransaction();
  try{$l=$this->pdo->prepare('SELECT id FROM domain WHERE id=? FOR UPDATE');$l->execute([$domain]);$q=$this->pdo->prepare('SELECT id,nama,jenis,nilai,ttl,prioritas FROM zona_dns WHERE id=? AND domain_id=? FOR UPDATE');$q->execute([$id,$domain]);$lama=$q->fetch(PDO::FETCH_ASSOC);if(!$lama)throw new \DomainException('Catatan DNS tidak ditemukan pada domain ini.');$h=$this->pdo->prepare('DELETE FROM zona_dns WHERE id=? AND domain_id=?');$h->execute([$id,$domain]);$this->antrekan($domain,'hapus',$id,$lama,(int)$u['id']);$this->audit((int)$u['id'],'dns_hapus',['domain'=>$d['nama'],'catatan_id'=>$id]);$this->pdo->commit();Tanggapan::json(['berhasil'=>true,'status_penerapan'=>'menunggu_adaptor']);
  }catch(Throwable $e){$this->gagalTransaksi($e,'Catatan DNS gagal dihapus.');}
 }
 private function aturDnssec(array $u,array $m,bool $aktif):never {
  $domain=(int)($m['domain_id']??0);$d=$this->wajibDomain($domain,(int)$u['id']);
  $this->pdo->beginTransaction();
  try{$q=$this->pdo->prepare('SELECT id FROM domain WHERE id=? FOR UPDATE');$q->execute([$domain]);$muatan=['operasi'=>$aktif?'dnssec_aktifkan':'dnssec_nonaktifkan','domain_id'=>$domain,'domain'=>$d['nama']];$a=$this->pdo->prepare("INSERT INTO antrean_pekerjaan(jenis,muatan,status,dibuat_oleh) VALUES('terapkan_dns',?,'menunggu',?)");$a->execute([json_encode($muatan,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),(int)$u['id']]);$this->audit((int)$u['id'],$muatan['operasi'],['domain'=>$d['nama']]);$this->pdo->commit();Tanggapan::json(['berhasil'=>true,'status_penerapan'=>'menunggu','pesan'=>$aktif?'Aktivasi DNSSEC masuk antrean. Setelah selesai, pasang DS aktif pada registrar domain.':'Penonaktifan DNSSEC masuk antrean. Pastikan DS registrar ditangani sesuai urutan agar validasi tidak gagal.'],202);
  }catch(Throwable $e){if($this->pdo->inTransaction())$this->pdo->rollBack();error_log($e->getMessage());Tanggapan::gagal('Permintaan DNSSEC gagal dimasukkan ke antrean.',409);}
 }
 private function wajibDomain(int $id,int $uid):array {$q=$this->pdo->prepare('SELECT id,nama,status FROM domain WHERE id=? AND pengguna_id=?');$q->execute([$id,$uid]);$d=$q->fetch(PDO::FETCH_ASSOC);if(!$d)Tanggapan::gagal('Domain tidak ditemukan pada akun ini.',404);if($d['status']==='ditangguhkan')Tanggapan::gagal('Domain ditangguhkan dan tidak dapat diubah.',403);return $d;}
 private function normalisasiAman(array $m,string $domain):array {try{return $this->normalisasi($m,$domain);}catch(\DomainException $e){Tanggapan::gagal($e->getMessage(),422);}}
 private function normalisasi(array $m,string $domain):array {
  $nama=strtolower(rtrim(trim((string)($m['nama']??'')),'.'));$jenis=strtoupper(trim((string)($m['jenis']??'')));$nilai=trim((string)($m['nilai']??''));$ttl=filter_var($m['ttl']??3600,FILTER_VALIDATE_INT);$prioritas=($m['prioritas']??'')===''?null:filter_var($m['prioritas'],FILTER_VALIDATE_INT);
  if(!in_array($jenis,self::JENIS,true))throw new \DomainException('Jenis record tidak didukung.');
  if($nama===''||strlen($nama)>253||!preg_match('/^(?:\*\.)?(?:[a-z0-9_](?:[a-z0-9_-]{0,61}[a-z0-9_])?\.)*[a-z0-9_](?:[a-z0-9_-]{0,61}[a-z0-9_])?$/',$nama))throw new \DomainException('Nama host DNS tidak sah.');
  if($nama!==$domain&&!str_ends_with($nama,'.'.$domain))throw new \DomainException('Nama host harus berada di dalam domain yang dipilih.');
  if($nilai===''||strlen($nilai)>4096)throw new \DomainException('Nilai catatan wajib diisi dan maksimal 4096 karakter.');
  if($ttl===false||$ttl<60||$ttl>604800)throw new \DomainException('TTL harus 60 sampai 604800 detik.');
  if($prioritas===false||($prioritas!==null&&($prioritas<0||$prioritas>65535)))throw new \DomainException('Prioritas harus 0 sampai 65535.');
  if($jenis==='A'&&filter_var($nilai,FILTER_VALIDATE_IP,FILTER_FLAG_IPV4)===false)throw new \DomainException('Record A harus berisi alamat IPv4.');
  if($jenis==='AAAA'&&filter_var($nilai,FILTER_VALIDATE_IP,FILTER_FLAG_IPV6)===false)throw new \DomainException('Record AAAA harus berisi alamat IPv6.');
  if(in_array($jenis,['CNAME','NS'],true)&&!$this->namaHostSah($nilai))throw new \DomainException('Nilai CNAME atau NS harus berupa nama host yang sah.');
  if($jenis==='MX'&&($prioritas===null||!$this->namaHostSah($nilai)))throw new \DomainException('Record MX memerlukan host tujuan dan prioritas.');
  if($jenis==='SRV'&&($prioritas===null||!preg_match('/^\d+\s+\d+\s+[a-z0-9.-]+\.?$/i',$nilai)))throw new \DomainException('Record SRV harus berisi bobot, port, dan host tujuan; isi prioritas secara terpisah.');
  if($jenis==='CAA'&&!preg_match('/^(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)\s+(?:issue|issuewild|iodef)\s+.+$/i',$nilai))throw new \DomainException('Format CAA: 0 issue "otoritas-sertifikat".');
  if($jenis!=='MX'&&$jenis!=='SRV'&&$prioritas!==null)throw new \DomainException('Prioritas hanya digunakan untuk MX dan SRV.');
  return ['nama'=>$nama,'jenis'=>$jenis,'nilai'=>$nilai,'ttl'=>$ttl,'prioritas'=>$prioritas];
 }
 private function namaHostSah(string $v):bool {$v=strtolower(rtrim($v,'.'));return strlen($v)<=253&&filter_var($v,FILTER_VALIDATE_DOMAIN,FILTER_FLAG_HOSTNAME)!==false;}
 private function validasiKonflik(int $domain,array $r,int $abaikan):void {
  $q=$this->pdo->prepare('SELECT jenis FROM zona_dns WHERE domain_id=? AND nama=? AND id<>?');$q->execute([$domain,$r['nama'],$abaikan]);$jenis=$q->fetchAll(PDO::FETCH_COLUMN);
  if($r['jenis']==='CNAME'&&($jenis||$r['nama']===$this->domainNama($domain)))throw new \DomainException('CNAME tidak boleh berdampingan dengan record lain atau dipasang pada akar domain.');
  if(in_array('CNAME',$jenis,true))throw new \DomainException('Nama host ini sudah memiliki CNAME.');
 }
 private function domainNama(int $id):string {$q=$this->pdo->prepare('SELECT nama FROM domain WHERE id=?');$q->execute([$id]);return(string)$q->fetchColumn();}
 private function antrekan(int $domain,string $aksi,int $id,array $r,int $uid,?array $lama=null):void {$muatan=['operasi'=>'dns_'.$aksi,'domain_id'=>$domain,'catatan_id'=>$id,'catatan'=>$r];if($lama!==null)$muatan['catatan_lama']=$lama;$q=$this->pdo->prepare("INSERT INTO antrean_pekerjaan(jenis,muatan,status,dibuat_oleh) VALUES('terapkan_dns',?,'menunggu',?)");$q->execute([json_encode($muatan,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),$uid]);}
 private function audit(int $uid,string $aksi,array $r):void {$q=$this->pdo->prepare('INSERT INTO catatan_audit(pengguna_id,aksi,rincian,alamat_ip) VALUES(?,?,?,?)');$q->execute([$uid,$aksi,json_encode($r,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),$_SERVER['REMOTE_ADDR']??null]);}
 private function gagalTransaksi(Throwable $e,string $pesan):never {if($this->pdo->inTransaction())$this->pdo->rollBack();if($e instanceof \DomainException)Tanggapan::gagal($e->getMessage(),422);error_log($e->getMessage());Tanggapan::gagal($pesan,409);}
}
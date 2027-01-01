<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Pengendali;
use PDO;
use Throwable;
use PlanetBintang\Panel\Inti\Keamanan;
use PlanetBintang\Panel\Inti\Tanggapan;
final class PengendaliWhm {
 public function __construct(private PDO $pdo){}
 public function akun():never {
  $admin=Keamanan::wajibPeran(['pemilik','administrator']);
  $metode=$_SERVER['REQUEST_METHOD']??'GET';
  if($metode==='GET')$this->daftar();
  if($metode!=='POST')Tanggapan::gagal('Metode tidak didukung.',405);
  Keamanan::periksaToken();
  $masukan=$_POST;
  if(str_contains($_SERVER['CONTENT_TYPE']??'','application/json')){$isi=json_decode(file_get_contents('php://input'),true);if(is_array($isi))$masukan=$isi;}
  $aksi=(string)($masukan['aksi']??'');
  if($aksi==='buat')$this->buat($admin,$masukan);
  if(in_array($aksi,['tangguhkan','aktifkan'],true))$this->ubahStatus($admin,$masukan,$aksi);
  if($aksi==='ubah_paket')$this->ubahPaket($admin,$masukan);
  Tanggapan::gagal('Operasi akun hosting tidak dikenal.',400);
 }
 private function daftar():never {
  $q=$this->pdo->query("SELECT a.id,a.pengguna_id,a.paket_id,a.nama_akun,a.peladen,a.kuota_disk,a.status,a.status_provisioning,a.dibuat_pada,p.nama AS nama_paket,u.nama AS nama_pelanggan,u.email FROM akun_hosting a JOIN paket_hosting p ON p.id=a.paket_id JOIN pengguna u ON u.id=a.pengguna_id ORDER BY a.id DESC");
  $paket=$this->pdo->query("SELECT id,nama,kuota_disk,kuota_lalu_lintas,maks_domain,maks_basis_data,maks_surel,maks_ftp FROM paket_hosting WHERE status='aktif' ORDER BY nama")->fetchAll();
  $pengguna=$this->pdo->query("SELECT id,nama,email FROM pengguna WHERE status='aktif' AND peran IN ('pelanggan','reseller') ORDER BY nama")->fetchAll();
  $pekerjaan=$this->pdo->query('SELECT id,jenis,status,dibuat_pada,mulai_pada,selesai_pada FROM antrean_pekerjaan ORDER BY id DESC LIMIT 30')->fetchAll();
  Tanggapan::json(['data'=>$q->fetchAll(),'paket'=>$paket,'pengguna'=>$pengguna,'pekerjaan'=>$pekerjaan]);
 }
 private function buat(array $admin,array $m):never {
  $pengguna=(int)($m['pengguna_id']??0);$paket=(int)($m['paket_id']??0);$nama=strtolower(trim((string)($m['nama_akun']??'')));$peladen=trim((string)($m['peladen']??''));
  if($pengguna<1||$paket<1||!preg_match('/^[a-z][a-z0-9_]{2,31}$/',$nama))Tanggapan::gagal('Pengguna, paket, atau nama akun tidak sah.');
  $this->pdo->beginTransaction();
  try {
   $u=$this->pdo->prepare("SELECT id,peran FROM pengguna WHERE id=? AND status='aktif' FOR UPDATE");$u->execute([$pengguna]);$pemilik=$u->fetch(PDO::FETCH_ASSOC);
   if(!$pemilik||!in_array($pemilik['peran'],['pelanggan','reseller'],true))throw new \DomainException('Pengguna tujuan harus berupa pelanggan atau reseller aktif.');
   $p=$this->pdo->prepare("SELECT * FROM paket_hosting WHERE id=? AND status='aktif' FOR UPDATE");$p->execute([$paket]);$paketData=$p->fetch(PDO::FETCH_ASSOC);
   if(!$paketData)throw new \DomainException('Paket hosting tidak tersedia atau nonaktif.');
   $cek=$this->pdo->prepare("SELECT COUNT(*) FROM akun_hosting WHERE pengguna_id=? AND status<>'dihapus'");$cek->execute([$pengguna]);
   if((int)$cek->fetchColumn()>0)throw new \DomainException('Pengguna sudah memiliki akun hosting. Gunakan akun terpisah untuk kebutuhan multi-akun.');
   $q=$this->pdo->prepare("INSERT INTO akun_hosting(pengguna_id,paket_id,nama_akun,peladen,kuota_disk,status,status_provisioning) VALUES(?,?,?,?,?,'aktif','menunggu')");
   $q->execute([$pengguna,$paket,$nama,$peladen!==''?$peladen:null,(int)$paketData['kuota_disk']]);$id=(int)$this->pdo->lastInsertId();
   $muatan=['operasi'=>'buat_akun','akun_hosting_id'=>$id,'nama_akun'=>$nama,'pengguna_id'=>$pengguna,'paket_id'=>$paket,'kuota_disk'=>(int)$paketData['kuota_disk'],'peladen'=>$peladen?:null];
   $this->antrekan('buat_akun_hosting',$muatan,(int)$admin['id']);
   $this->audit((int)$admin['id'],'whm_buat_akun',['akun_id'=>$id,'pengguna_id'=>$pengguna,'paket_id'=>$paket]);
   $this->pdo->commit();Tanggapan::json(['berhasil'=>true,'id'=>$id,'status_provisioning'=>'menunggu_adaptor'],201);
  }catch(Throwable $e){if($this->pdo->inTransaction())$this->pdo->rollBack();if($e instanceof \DomainException)Tanggapan::gagal($e->getMessage(),422);error_log($e->getMessage());Tanggapan::gagal('Akun hosting gagal dibuat. Periksa batasan basis data dan catatan peladen.',409);}
 }
 private function ubahStatus(array $admin,array $m,string $aksi):never {
  $id=(int)($m['id']??0);if($id<1)Tanggapan::gagal('ID akun tidak sah.');
  $status=$aksi==='tangguhkan'?'ditangguhkan':'aktif';
  $this->pdo->beginTransaction();
  try{$q=$this->pdo->prepare('SELECT id,pengguna_id,nama_akun,status FROM akun_hosting WHERE id=? FOR UPDATE');$q->execute([$id]);$akun=$q->fetch(PDO::FETCH_ASSOC);if(!$akun||$akun['status']==='dihapus')throw new \DomainException('Akun hosting tidak ditemukan atau sudah dihapus.');
   if($akun['status']===$status)throw new \DomainException('Akun sudah berada pada status yang diminta.');
   $u=$this->pdo->prepare("UPDATE akun_hosting SET status=?,status_provisioning='menunggu' WHERE id=?");$u->execute([$status,$id]);
   $this->antrekan($aksi.'_akun_hosting',['operasi'=>$aksi.'_akun','akun_hosting_id'=>$id,'nama_akun'=>$akun['nama_akun'],'pengguna_id'=>(int)$akun['pengguna_id']],(int)$admin['id']);
   $this->audit((int)$admin['id'],'whm_'.$aksi,['akun_id'=>$id]);$this->pdo->commit();Tanggapan::json(['berhasil'=>true,'status'=>$status,'status_provisioning'=>'menunggu_adaptor']);
  }catch(Throwable $e){if($this->pdo->inTransaction())$this->pdo->rollBack();if($e instanceof \DomainException)Tanggapan::gagal($e->getMessage(),422);error_log($e->getMessage());Tanggapan::gagal('Status akun tidak dapat diubah.',409);}
 }
 private function ubahPaket(array $admin,array $m):never {
  $id=(int)($m['id']??0);$paket=(int)($m['paket_id']??0);if($id<1||$paket<1)Tanggapan::gagal('Akun atau paket tidak sah.');
  $this->pdo->beginTransaction();
  try{$a=$this->pdo->prepare('SELECT id,nama_akun,pengguna_id FROM akun_hosting WHERE id=? AND status<>\'dihapus\' FOR UPDATE');$a->execute([$id]);$akun=$a->fetch(PDO::FETCH_ASSOC);if(!$akun)throw new \DomainException('Akun hosting tidak ditemukan.');
   $p=$this->pdo->prepare("SELECT id,nama,kuota_disk,maks_domain,maks_basis_data,maks_surel,maks_ftp FROM paket_hosting WHERE id=? AND status='aktif' FOR UPDATE");$p->execute([$paket]);$paketData=$p->fetch(PDO::FETCH_ASSOC);if(!$paketData)throw new \DomainException('Paket tujuan tidak aktif.');
   $batas=['domain'=>['SELECT COUNT(*) FROM domain WHERE pengguna_id=?','maks_domain'],'basis_data'=>['SELECT COUNT(*) FROM basis_data WHERE pengguna_id=?','maks_basis_data'],'surel'=>['SELECT COUNT(*) FROM akun_surel s JOIN domain d ON d.id=s.domain_id WHERE d.pengguna_id=?','maks_surel'],'ftp'=>['SELECT COUNT(*) FROM akun_ftp WHERE pengguna_id=?','maks_ftp']];
   foreach($batas as $nama=>$aturan){$h=$this->pdo->prepare($aturan[0]);$h->execute([(int)$akun['pengguna_id']]);if((int)$h->fetchColumn()>(int)$paketData[$aturan[1]])throw new \DomainException('Paket tujuan memiliki batas '.$nama.' lebih kecil daripada pemakaian akun saat ini.');}
   $disk=$this->pdo->prepare('SELECT ukuran_disk FROM penggunaan_sumber_daya WHERE akun_hosting_id=? ORDER BY tercatat_pada DESC,id DESC LIMIT 1');$disk->execute([$id]);$pemakaian=$disk->fetchColumn();if($pemakaian!==false&&(int)$pemakaian>(int)$paketData['kuota_disk'])throw new \DomainException('Kuota disk paket tujuan lebih kecil daripada pemakaian disk terakhir.');

   $q=$this->pdo->prepare("UPDATE akun_hosting SET paket_id=?,kuota_disk=?,status_provisioning='menunggu' WHERE id=?");$q->execute([$paket,(int)$paketData['kuota_disk'],$id]);
   $this->antrekan('ubah_paket_hosting',['operasi'=>'ubah_paket','akun_hosting_id'=>$id,'nama_akun'=>$akun['nama_akun'],'paket_id'=>$paket,'kuota_disk'=>(int)$paketData['kuota_disk']],(int)$admin['id']);
   $this->audit((int)$admin['id'],'whm_ubah_paket',['akun_id'=>$id,'paket_id'=>$paket]);$this->pdo->commit();Tanggapan::json(['berhasil'=>true,'paket'=>$paketData['nama'],'status_provisioning'=>'menunggu_adaptor']);
  }catch(Throwable $e){if($this->pdo->inTransaction())$this->pdo->rollBack();if($e instanceof \DomainException)Tanggapan::gagal($e->getMessage(),422);error_log($e->getMessage());Tanggapan::gagal('Perubahan paket gagal disimpan.',409);}
 }
 private function antrekan(string $jenis,array $muatan,int $admin):void{$q=$this->pdo->prepare("INSERT INTO antrean_pekerjaan(jenis,muatan,status,dibuat_oleh) VALUES(?,?,'menunggu',?)");$q->execute([$jenis,json_encode($muatan,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),$admin]);}
 private function audit(int $admin,string $aksi,array $rincian):void{$q=$this->pdo->prepare('INSERT INTO catatan_audit(pengguna_id,aksi,rincian,alamat_ip) VALUES(?,?,?,?)');$q->execute([$admin,$aksi,json_encode($rincian,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),$_SERVER['REMOTE_ADDR']??null]);}
}

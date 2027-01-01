<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Layanan;
use PDO;
use RuntimeException;
final class AdaptorSurel {
 private string $akar;
 public function __construct(private PDO $pdo){$this->akar=rtrim((string)($_ENV['MAIL_STORAGE_ROOT']??''),DIRECTORY_SEPARATOR);}
 public function tersedia():bool {
  return $this->akar!==''&&str_starts_with($this->akar,DIRECTORY_SEPARATOR)&&is_dir($this->akar)&&is_writable($this->akar)&&extension_loaded('pdo_mysql');
 }
 public function buat(int $id,int $uid):array {
  if(!$this->tersedia())throw new RuntimeException('Penyimpanan surel belum dikonfigurasi atau tidak dapat ditulis.');
  $q=$this->pdo->prepare("SELECT a.id,a.alamat,a.kuota,d.nama AS domain FROM akun_surel a JOIN domain d ON d.id=a.domain_id WHERE a.id=? AND d.pengguna_id=?");
  $q->execute([$id,$uid]);$a=$q->fetch(PDO::FETCH_ASSOC);if(!$a)throw new RuntimeException('Kotak surat tidak ditemukan atau bukan milik pelanggan.');
  $bagian=explode('@',(string)$a['alamat']);if(count($bagian)!==2||!preg_match('/^[a-z0-9._+-]+$/i',$bagian[0])||!preg_match('/^[a-z0-9.-]+$/i',$bagian[1]))throw new RuntimeException('Alamat kotak surat tidak memenuhi aturan jalur penyimpanan.');
  $jalur=realpath($this->akar);if($jalur===false)throw new RuntimeException('Akar penyimpanan surel tidak sah.');
  $direktori=$jalur.DIRECTORY_SEPARATOR.strtolower($bagian[1]).DIRECTORY_SEPARATOR.strtolower($bagian[0]);
  $domainDir=dirname($direktori);
  foreach([$domainDir,$direktori,$direktori.'/cur',$direktori.'/new',$direktori.'/tmp'] as $dir){
   if(!is_dir($dir)&&!mkdir($dir,0700,true)&&!is_dir($dir))throw new RuntimeException('Direktori kotak surat tidak dapat dibuat.');
   $nyata=realpath($dir);if($nyata===false||($nyata!==$jalur&&!str_starts_with($nyata,$jalur.DIRECTORY_SEPARATOR)))throw new RuntimeException('Jalur kotak surat keluar dari akar penyimpanan.');
  }
  $maildir=str_replace(DIRECTORY_SEPARATOR,'/',substr($direktori,strlen($jalur)+1)).'/';
  $this->pdo->beginTransaction();
  try{
   $s=$this->pdo->prepare("UPDATE akses_surel SET maildir=?,status='aktif',diperbarui_pada=NOW() WHERE akun_surel_id=?");
   $s->execute([$maildir,$id]);
   $s=$this->pdo->prepare("UPDATE akun_surel SET status='aktif' WHERE id=?");$s->execute([$id]);
   $this->pdo->commit();
  }catch(\Throwable $e){if($this->pdo->inTransaction())$this->pdo->rollBack();throw $e;}
  return ['status'=>'selesai','alamat'=>$a['alamat'],'maildir'=>$maildir,'kuota_bita'=>(int)$a['kuota'],'pesan'=>'Kotak surat dan struktur Maildir berhasil disiapkan.'];
 }
}

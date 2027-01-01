<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Pengendali;
use PDO;
use PlanetBintang\Panel\Inti\Keamanan;
use PlanetBintang\Panel\Inti\Tanggapan;
final class PengendaliSumberDaya {
 private const SUMBER=[
  'dns'=>['tabel'=>'zona_dns','kolom'=>['domain_id','nama','jenis','nilai','ttl','prioritas'],'admin'=>false],
  'surel'=>['tabel'=>'akun_surel','kolom'=>['domain_id','alamat','kuota'],'admin'=>false],
  'basis_data'=>['tabel'=>'basis_data','kolom'=>['nama','mesin'],'admin'=>false],
  'ftp'=>['tabel'=>'akun_ftp','kolom'=>['nama_pengguna','direktori','kuota'],'admin'=>false],
  'cadangan'=>['tabel'=>'cadangan','kolom'=>['lokasi'],'admin'=>false],
  'tls'=>['tabel'=>'sertifikat_tls','kolom'=>['domain_id','penyedia'],'admin'=>false],
  'paket'=>['tabel'=>'paket_hosting','kolom'=>['nama','kuota_disk','kuota_lalu_lintas','maks_domain','maks_basis_data','maks_surel','maks_ftp'],'admin'=>true],
  'akun_hosting'=>['tabel'=>'akun_hosting','kolom'=>['pengguna_id','paket_id','nama_akun','peladen','kuota_disk'],'admin'=>true],
  'peladen'=>['tabel'=>'peladen_panel','kolom'=>['nama','alamat','jenis','port'],'admin'=>true]
 ];
 public function __construct(private PDO $pdo){}
 public function proses(string $sumber):never {
  $u=Keamanan::wajibMasuk();
  if(!isset(self::SUMBER[$sumber]))Tanggapan::gagal('Jenis sumber daya tidak tersedia.',404);
  $aturan=self::SUMBER[$sumber];
  if($aturan['admin'])Keamanan::wajibPeran(['pemilik','administrator']);
  $metode=$_SERVER['REQUEST_METHOD']??'GET';
  if($metode==='GET')$this->daftar($sumber,$aturan,$u);
  if($metode!=='POST')Tanggapan::gagal('Metode tidak didukung.',405);
  Keamanan::periksaToken();
  $masukan=$_POST;
  if(str_contains($_SERVER['CONTENT_TYPE']??'','application/json')){$isi=json_decode(file_get_contents('php://input'),true);if(is_array($isi))$masukan=$isi;}
  if(in_array($sumber,['dns','surel','tls'],true)){
   $domain=(int)($masukan['domain_id']??0);$cek=$this->pdo->prepare($sumber==='surel'?"SELECT id FROM domain WHERE id=? AND pengguna_id=? AND status='aktif'":'SELECT id FROM domain WHERE id=? AND pengguna_id=?');$cek->execute([$domain,$u['id']]);if(!$cek->fetchColumn())Tanggapan::gagal('Domain tidak ditemukan pada akun ini.',404);
  }
  if($sumber==='ftp'&&($masukan['tindakan']??'')==='putar_sftp'){
   $akunId=(int)($masukan['akun_ftp_id']??0);$kunciBaru=trim((string)($masukan['kunci_publik_ssh']??''));
   if(strlen($kunciBaru)>16384||!preg_match('/^(ssh-ed25519|ssh-rsa|ecdsa-sha2-nistp256|ecdsa-sha2-nistp384|ecdsa-sha2-nistp521) [A-Za-z0-9+\/=]+(?: .*)?$/',$kunciBaru))Tanggapan::gagal('Kunci publik SSH baru tidak sah.');
   $cek=$this->pdo->prepare("SELECT s.id FROM akses_sftp s JOIN akun_ftp a ON a.id=s.akun_ftp_id WHERE a.id=? AND a.pengguna_id=? AND s.status='aktif'");
   $cek->execute([$akunId,(int)$u['id']]);if(!$cek->fetchColumn())Tanggapan::gagal('Akses SFTP aktif tidak ditemukan.',404);
   $this->pdo->beginTransaction();
   try{$job=$this->pdo->prepare("INSERT INTO antrean_pekerjaan(jenis,muatan,status,dibuat_oleh) VALUES('putar_sftp',?,'menunggu',?)");$job->execute([json_encode(['operasi'=>'putar','akun_ftp_id'=>$akunId,'pengguna_id'=>(int)$u['id'],'kunci_publik_ssh'=>$kunciBaru],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),(int)$u['id']]);$this->audit((int)$u['id'],'putar_sftp',['akun_ftp_id'=>$akunId]);$this->pdo->commit();Tanggapan::json(['berhasil'=>true,'status'=>'menunggu_rotasi'],202);}catch(\Throwable $e){if($this->pdo->inTransaction())$this->pdo->rollBack();error_log($e->getMessage());Tanggapan::gagal('Rotasi kunci tidak dapat dimasukkan ke antrean.',409);}
  }
  if($sumber==='ftp'&&($masukan['tindakan']??'')==='cabut_sftp'){
   $akunId=(int)($masukan['akun_ftp_id']??0);
   $cek=$this->pdo->prepare('SELECT a.id,s.id AS akses_id,s.status FROM akun_ftp a JOIN akses_sftp s ON s.akun_ftp_id=a.id WHERE a.id=? AND a.pengguna_id=?');
   $cek->execute([$akunId,(int)$u['id']]);$akses=$cek->fetch(PDO::FETCH_ASSOC);
   if(!$akses)Tanggapan::gagal('Akses SFTP tidak ditemukan.',404);
   if($akses['status']==='nonaktif')Tanggapan::gagal('Akses SFTP sudah nonaktif.',409);
   $this->pdo->beginTransaction();
   try{$job=$this->pdo->prepare("INSERT INTO antrean_pekerjaan(jenis,muatan,status,dibuat_oleh) VALUES('cabut_sftp',?,'menunggu',?)");$job->execute([json_encode(['operasi'=>'cabut','akun_ftp_id'=>$akunId,'pengguna_id'=>(int)$u['id']],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),(int)$u['id']]);$this->audit((int)$u['id'],'cabut_sftp',['akun_ftp_id'=>$akunId]);$this->pdo->commit();Tanggapan::json(['berhasil'=>true,'status'=>'menunggu_pencabutan'],202);}catch(\\Throwable $e){if($this->pdo->inTransaction())$this->pdo->rollBack();error_log($e->getMessage());Tanggapan::gagal('Pencabutan SFTP tidak dapat dimasukkan ke antrean.',409);}
  }
  $nilai=[];
  foreach($aturan['kolom'] as $kolom){if(!array_key_exists($kolom,$masukan))continue;$v=$masukan[$kolom];if(is_string($v))$v=trim($v);if($v==='')continue;$nilai[$kolom]=$v;}
  if(in_array($sumber,['basis_data','ftp','cadangan'],true))$nilai['pengguna_id']=(int)$u['id'];
  $wajib=match($sumber){'dns'=>['domain_id','nama','jenis','nilai'],'surel'=>['domain_id','alamat'],'basis_data'=>['nama'],'ftp'=>['nama_pengguna','direktori'],'cadangan'=>['lokasi'],'tls'=>['domain_id','penyedia'],'paket'=>['nama'],'akun_hosting'=>['pengguna_id','paket_id','nama_akun'],'peladen'=>['nama','alamat','jenis'],default=>[]};
  foreach($wajib as $k)if(!isset($nilai[$k]))Tanggapan::gagal('Kolom wajib belum diisi: '.$k);
  if(isset($nilai['jenis'])&&$sumber==='dns'&&!in_array($nilai['jenis'],['A','AAAA','CNAME','MX','TXT','NS','SRV','CAA'],true))Tanggapan::gagal('Jenis catatan DNS tidak sah.');
  if(isset($nilai['alamat'])&&$sumber==='surel'&&!filter_var($nilai['alamat'],FILTER_VALIDATE_EMAIL))Tanggapan::gagal('Alamat surel tidak sah.');
  $hashSurel=null;if($sumber==='ftp'){$kata=(string)($masukan['kata_sandi']??'');if(strlen($kata)<12||strlen($kata)>72)Tanggapan::gagal('Kata sandi FTP wajib 12–72 karakter.');$hashFtp=password_hash($kata,PASSWORD_BCRYPT,['cost'=>12]);if($hashFtp===false)Tanggapan::gagal('Kata sandi FTP tidak dapat diamankan.');$nilai['status']='nonaktif';$nilai['kata_sandi_hash']=$hashFtp;}
  if($sumber==='surel'){$kata=(string)($masukan['kata_sandi']??'');if(strlen($kata)<12||strlen($kata)>72)Tanggapan::gagal('Kata sandi kotak surat wajib 12–72 karakter.');$hashSurel=password_hash($kata,PASSWORD_BCRYPT,['cost'=>12]);if($hashSurel===false)Tanggapan::gagal('Kata sandi tidak dapat diamankan.');$nilai['status']='nonaktif';}
  if($sumber==='akun_hosting'&&!$this->penggunaAda((int)$nilai['pengguna_id']))Tanggapan::gagal('Pengguna tujuan tidak ditemukan.');
  if($sumber==='basis_data'&&!preg_match('/^[A-Za-z][A-Za-z0-9_]{1,63}$/',(string)$nilai['nama']))Tanggapan::gagal('Nama basis data harus berupa pengenal 2–64 karakter.');
  if($sumber==='ftp'&&!preg_match('/^[A-Za-z][A-Za-z0-9_.]{2,63}$/',(string)$nilai['nama_pengguna']))Tanggapan::gagal('Nama pengguna FTP tidak sah.');
  $kunciSftp=null;
  if($sumber==='ftp'&&trim((string)($masukan['kunci_publik_ssh']??''))!==''){
   $kunciSftp=trim((string)$masukan['kunci_publik_ssh']);
   if(strlen($kunciSftp)>16384||!preg_match('/^(ssh-ed25519|ssh-rsa|ecdsa-sha2-nistp256|ecdsa-sha2-nistp384|ecdsa-sha2-nistp521) [A-Za-z0-9+\/=]+(?: .*)?$/',$kunciSftp))Tanggapan::gagal('Kunci publik SSH tidak sah atau jenisnya tidak didukung.');
  }
  if($sumber==='surel'){
   $bagian=explode('@',(string)$nilai['alamat']);$q=$this->pdo->prepare('SELECT nama FROM domain WHERE id=? AND pengguna_id=?');$q->execute([(int)$nilai['domain_id'],(int)$u['id']]);$domainNama=(string)$q->fetchColumn();
   if(!$domainNama||strtolower((string)($bagian[1]??''))!==strtolower($domainNama))Tanggapan::gagal('Alamat surel harus menggunakan domain yang dipilih.');
  }
  if(in_array($sumber,['basis_data','ftp','surel'],true))$this->periksaBatas((int)$u['id'],$sumber);

  $kolom=array_keys($nilai);$tabel=$aturan['tabel'];$sql='INSERT INTO '.$tabel.'('.implode(',',$kolom).') VALUES('.implode(',',array_fill(0,count($kolom),'?')).')';
  try{$this->pdo->beginTransaction();$q=$this->pdo->prepare($sql);$q->execute(array_values($nilai));$id=(int)$this->pdo->lastInsertId();if($sumber==='basis_data'){$job=$this->pdo->prepare("INSERT INTO antrean_pekerjaan(jenis,muatan,status,dibuat_oleh) VALUES('provisi_basis_data',?,'menunggu',?)");$job->execute([json_encode(['operasi'=>'buat','basis_data_id'=>$id,'pengguna_id'=>(int)$u['id']],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),(int)$u['id']]);}if($sumber==='ftp'){$akses=$this->pdo->prepare("INSERT INTO akses_ftp(akun_ftp_id,kata_sandi_hash,status) VALUES(?,?,'menunggu')");$akses->execute([$id,$hashFtp]);$job=$this->pdo->prepare("INSERT INTO antrean_pekerjaan(jenis,muatan,status,dibuat_oleh) VALUES('provisi_ftp',?,'menunggu',?)");$job->execute([json_encode(['operasi'=>'buat','akun_ftp_id'=>$id,'pengguna_id'=>(int)$u['id']],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),(int)$u['id']]);if($kunciSftp!==null){$namaSistem='pb_sftp_'.$id;$sidik=hash('sha256',$kunciSftp);$sftp=$this->pdo->prepare("INSERT INTO akses_sftp(akun_ftp_id,sidik_jari_kunci,kunci_publik_ssh,nama_pengguna_sistem,status) VALUES(?,?,?,?,'menunggu')");$sftp->execute([$id,$sidik,$kunciSftp,$namaSistem]);$aksesSftpId=(int)$this->pdo->lastInsertId();$auditKunci=$this->pdo->prepare("INSERT INTO riwayat_kunci_sftp(akses_sftp_id,sidik_jari_kunci,tindakan) VALUES(?,?,'ditambahkan')");$auditKunci->execute([$aksesSftpId,$sidik]);$jobSftp=$this->pdo->prepare("INSERT INTO antrean_pekerjaan(jenis,muatan,status,dibuat_oleh) VALUES('provisi_sftp',?,'menunggu',?)");$jobSftp->execute([json_encode(['operasi'=>'buat','akun_ftp_id'=>$id,'pengguna_id'=>(int)$u['id']],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),(int)$u['id']]);}}if($sumber==='surel'){$akses=$this->pdo->prepare("INSERT INTO akses_surel(akun_surel_id,kata_sandi_hash,status) VALUES(?,?,'menunggu')");$akses->execute([$id,$hashSurel]);$job=$this->pdo->prepare("INSERT INTO antrean_pekerjaan(jenis,muatan,status,dibuat_oleh) VALUES('provisi_surel',?,'menunggu',?)");$job->execute([json_encode(['operasi'=>'buat','akun_surel_id'=>$id,'pengguna_id'=>(int)$u['id']],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),(int)$u['id']]);}$this->audit((int)$u['id'],'buat_'.$sumber,['id'=>$id]);$this->pdo->commit();Tanggapan::json(['berhasil'=>true,'id'=>$id,'status_provisioning'=>in_array($sumber,['basis_data','surel','ftp'],true)?'menunggu':'tersimpan'],201);}catch(\Throwable $e){if($this->pdo->inTransaction())$this->pdo->rollBack();error_log($e->getMessage());Tanggapan::gagal('Data tidak dapat disimpan atau pekerjaan tidak dapat dimasukkan ke antrean.',409);}
 }
 private function daftar(string $sumber,array $aturan,array $u):never {
  $tabel=$aturan['tabel'];
  if($sumber==='dns'){$sql='SELECT z.* FROM zona_dns z JOIN domain d ON d.id=z.domain_id WHERE d.pengguna_id=? ORDER BY z.id DESC';$arg=[$u['id']];}
  elseif($sumber==='ftp'){$sql="SELECT a.id,a.nama_pengguna,a.direktori,a.kuota,a.status,x.status AS status_provisioning,s.status AS status_sftp,s.nama_pengguna_sistem,s.sidik_jari_kunci FROM akun_ftp a LEFT JOIN akses_ftp x ON x.akun_ftp_id=a.id LEFT JOIN akses_sftp s ON s.akun_ftp_id=a.id WHERE a.pengguna_id=? ORDER BY a.id DESC";$arg=[$u['id']];}
  elseif($sumber==='surel'){$sql="SELECT s.id,s.domain_id,s.alamat,s.kuota,s.status,CASE WHEN x.status='menunggu' THEN (SELECT ap.status FROM antrean_pekerjaan ap WHERE ap.jenis='provisi_surel' AND CAST(JSON_UNQUOTE(JSON_EXTRACT(ap.muatan,'$.akun_surel_id')) AS UNSIGNED)=s.id ORDER BY ap.id DESC LIMIT 1) ELSE x.status END AS status_provisioning,x.maildir FROM akun_surel s JOIN domain d ON d.id=s.domain_id LEFT JOIN akses_surel x ON x.akun_surel_id=s.id WHERE d.pengguna_id=? ORDER BY s.id DESC";$arg=[$u['id']];}
  elseif($sumber==='tls'){$sql='SELECT t.* FROM sertifikat_tls t JOIN domain d ON d.id=t.domain_id WHERE d.pengguna_id=? ORDER BY t.id DESC';$arg=[$u['id']];}
  elseif(in_array($sumber,['paket','peladen'],true)){$sql='SELECT * FROM '.$tabel.' ORDER BY id DESC';$arg=[];}
  elseif($sumber==='akun_hosting'){$sql='SELECT * FROM akun_hosting ORDER BY id DESC';$arg=[];}
  elseif($sumber==='basis_data'){$sql="SELECT b.*,a.nama_basis_data,a.nama_pengguna,a.sandi_terenkripsi,(SELECT ap.status FROM antrean_pekerjaan ap WHERE ap.jenis='provisi_basis_data' AND CAST(JSON_UNQUOTE(JSON_EXTRACT(ap.muatan,'$.basis_data_id')) AS UNSIGNED)=b.id ORDER BY ap.id DESC LIMIT 1) AS status_provisioning FROM basis_data b LEFT JOIN akses_basis_data a ON a.basis_data_id=b.id WHERE b.pengguna_id=? ORDER BY b.id DESC";$arg=[$u['id']];}
  else{$sql='SELECT * FROM '.$tabel.' WHERE pengguna_id=? ORDER BY id DESC';$arg=[$u['id']];}
  $q=$this->pdo->prepare($sql);$q->execute($arg);$data=$q->fetchAll(PDO::FETCH_ASSOC);
  if($sumber==='basis_data'){foreach($data as &$item){$terenkripsi=$item['sandi_terenkripsi']??null;unset($item['sandi_terenkripsi']);$item['kata_sandi']=$terenkripsi ? \PlanetBintang\Panel\Inti\KunciRahasia::dekripsi((string)$terenkripsi):null;}unset($item);}
  Tanggapan::json(['sumber'=>$sumber,'data'=>$data]);
 }
 private function periksaBatas(int $pengguna,string $sumber):void{
  $q=$this->pdo->prepare("SELECT p.maks_basis_data,p.maks_surel,p.maks_ftp FROM akun_hosting a JOIN paket_hosting p ON p.id=a.paket_id WHERE a.pengguna_id=? AND a.status='aktif' AND p.status='aktif' LIMIT 1");$q->execute([$pengguna]);$paket=$q->fetch(PDO::FETCH_ASSOC);
  if(!$paket)Tanggapan::gagal('Akun hosting aktif dan paket aktif diperlukan untuk membuat sumber daya.',403);
  $aturan=['basis_data'=>['batas'=>'maks_basis_data','sql'=>'SELECT COUNT(*) FROM basis_data WHERE pengguna_id=?'],'ftp'=>['batas'=>'maks_ftp','sql'=>'SELECT COUNT(*) FROM akun_ftp WHERE pengguna_id=?'],'surel'=>['batas'=>'maks_surel','sql'=>'SELECT COUNT(*) FROM akun_surel a JOIN domain d ON d.id=a.domain_id WHERE d.pengguna_id=?']];
  $r=$aturan[$sumber];$hitung=$this->pdo->prepare($r['sql']);$hitung->execute([$pengguna]);if((int)$hitung->fetchColumn()>=(int)$paket[$r['batas']])Tanggapan::gagal('Batas paket hosting untuk '.$sumber.' telah tercapai.',422);
 }
 private function penggunaAda(int $id):bool{$q=$this->pdo->prepare("SELECT id FROM pengguna WHERE id=? AND status='aktif'");$q->execute([$id]);return(bool)$q->fetchColumn();}
 private function audit(int $id,string $aksi,array $rincian):void{$q=$this->pdo->prepare('INSERT INTO catatan_audit(pengguna_id,aksi,rincian,alamat_ip) VALUES(?,?,?,?)');$q->execute([$id,$aksi,json_encode($rincian,JSON_UNESCAPED_UNICODE),$_SERVER['REMOTE_ADDR']??null]);}
}

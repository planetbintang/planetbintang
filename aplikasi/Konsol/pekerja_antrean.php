<?php
declare(strict_types=1);
use PlanetBintang\Panel\Inti\PangkalanData;
use PlanetBintang\Panel\Layanan\AdaptorPowerDns;
use PlanetBintang\Panel\Layanan\AdaptorMySql;
use PlanetBintang\Panel\Layanan\AdaptorSurel;
use PlanetBintang\Panel\Layanan\AdaptorFtp;
use PlanetBintang\Panel\Layanan\AdaptorSftp;
require dirname(__DIR__,2).'/vendor/autoload.php';
Dotenv\Dotenv::createImmutable(dirname(__DIR__,2))->safeLoad();
date_default_timezone_set('Asia/Jakarta');
$pdo=PangkalanData::koneksi();
$adaptor=new AdaptorPowerDns($pdo);
$adaptorMySql=new AdaptorMySql($pdo);
$adaptorSurel=new AdaptorSurel($pdo);
$adaptorFtp=null;$adaptorSftp=null;
try{$adaptorFtp=new AdaptorFtp($pdo);}catch(Throwable $e){error_log('Adaptor FTPS: '.$e->getMessage());}
try{$adaptorSftp=new AdaptorSftp($pdo);}catch(Throwable $e){error_log('Adaptor SFTP: '.$e->getMessage());}
$kunciPekerja=$pdo->query("SELECT GET_LOCK('pb_panel_antrean_utama',0)")->fetchColumn();
if((int)$kunciPekerja!==1){fwrite(STDERR,"Pekerja antrean lain sedang berjalan.\n");exit(0);}
$pulih=$pdo->prepare("UPDATE antrean_pekerjaan SET status='menunggu',mulai_pada=NULL,hasil=JSON_OBJECT('pesan','Pekerjaan dipulihkan setelah proses pekerja terhenti.') WHERE status='berjalan' AND mulai_pada<NOW()-INTERVAL 15 MINUTE");
$pulih->execute();
if($adaptorSftp && $adaptorSftp->tersedia()){$ulangSftp=$pdo->prepare("UPDATE antrean_pekerjaan SET status='menunggu',mulai_pada=NULL,selesai_pada=NULL,hasil=NULL WHERE status='memerlukan_adaptor' AND jenis IN ('provisi_sftp','cabut_sftp','putar_sftp')");$ulangSftp->execute();}
if($adaptorFtp && $adaptorFtp->tersedia()){$ulangFtp=$pdo->prepare("UPDATE antrean_pekerjaan SET status='menunggu',mulai_pada=NULL,selesai_pada=NULL,hasil=NULL WHERE status='memerlukan_adaptor' AND jenis='provisi_ftp'");$ulangFtp->execute();}
if($adaptorSurel->tersedia()){
 $ulangSurel=$pdo->prepare("UPDATE antrean_pekerjaan SET status='menunggu',mulai_pada=NULL,selesai_pada=NULL,hasil=NULL WHERE status='memerlukan_adaptor' AND jenis='provisi_surel'");
 $ulangSurel->execute();
}
if($adaptorMySql->tersedia()){
 $ulangDb=$pdo->prepare("UPDATE antrean_pekerjaan SET status='menunggu',mulai_pada=NULL,selesai_pada=NULL,hasil=NULL WHERE status='memerlukan_adaptor' AND jenis='provisi_basis_data'");
 $ulangDb->execute();
}
if($adaptor->tersedia()){
 $ulang=$pdo->prepare("UPDATE antrean_pekerjaan SET status='menunggu',mulai_pada=NULL,selesai_pada=NULL,hasil=NULL WHERE status='memerlukan_adaptor' AND jenis='terapkan_dns' AND JSON_UNQUOTE(JSON_EXTRACT(muatan,'$.operasi')) IN ('dns_buat','dns_ubah','dns_hapus','dnssec_aktifkan','dnssec_nonaktifkan')");
 $ulang->execute();
}
$selesai=0;$ditahan=0;$gagal=0;
for($i=0;$i<20;$i++){
 $pdo->beginTransaction();
 try{
  $q=$pdo->query("SELECT id,jenis,muatan FROM antrean_pekerjaan WHERE status='menunggu' ORDER BY id ASC LIMIT 1 FOR UPDATE");
  $pekerjaan=$q->fetch(PDO::FETCH_ASSOC);
  if(!$pekerjaan){$pdo->commit();break;}
  $ubah=$pdo->prepare("UPDATE antrean_pekerjaan SET status='berjalan',mulai_pada=NOW(),hasil=NULL WHERE id=? AND status='menunggu'");
  $ubah->execute([(int)$pekerjaan['id']]);$pdo->commit();
 }catch(Throwable $e){if($pdo->inTransaction())$pdo->rollBack();error_log($e->getMessage());$gagal++;break;}
 $id=(int)$pekerjaan['id'];$muatan=json_decode((string)$pekerjaan['muatan'],true);if(!is_array($muatan))$muatan=[];
 $jenis=(string)$pekerjaan['jenis'];$operasi=(string)($muatan['operasi']??'');
 try{
  if($jenis==='terapkan_dns'&&in_array($operasi,['dns_buat','dns_ubah','dns_hapus','dnssec_aktifkan','dnssec_nonaktifkan'],true)){
   if(!$adaptor->tersedia()){$hasil=['status'=>'memerlukan_adaptor','pesan'=>'PowerDNS belum dikonfigurasi. Isi variabel POWERDNS_API_URL, POWERDNS_API_KEY, POWERDNS_SERVER_ID, dan POWERDNS_NAMESERVERS.'];$status='memerlukan_adaptor';$ditahan++;}
   else{$hasil=$adaptor->jalankan($operasi,$muatan);$status='selesai';$selesai++;}
  }elseif($jenis==='provisi_basis_data'&&$operasi==='buat'){
   if(!$adaptorMySql->tersedia()){$hasil=['status'=>'memerlukan_adaptor','pesan'=>'Provisioning MySQL belum dikonfigurasi. Isi MYSQL_PROVISION_HOST, MYSQL_PROVISION_USER, MYSQL_PROVISION_PASS, MYSQL_DATABASE_PREFIX, dan PANEL_ENCRYPTION_KEY.'];$status='memerlukan_adaptor';$ditahan++;}
   else{$hasil=$adaptorMySql->buat((int)($muatan['basis_data_id']??0),(int)($muatan['pengguna_id']??0));$status='selesai';$selesai++;}
  }elseif($jenis==='provisi_ftp'&&$operasi==='buat'){
   if(!$adaptorFtp || !$adaptorFtp->tersedia()){$hasil=['status'=>'memerlukan_adaptor','pesan'=>'FTPS belum dikonfigurasi. Isi FTP_STORAGE_ROOT dan siapkan penyimpanan FTP.'];$status='memerlukan_adaptor';$ditahan++;}
   else{$hasil=$adaptorFtp->buat((int)($muatan['akun_ftp_id']??0),(int)($muatan['pengguna_id']??0));$status='selesai';$selesai++;}
  }elseif($jenis==='provisi_sftp'&&$operasi==='buat'){
   if(!$adaptorSftp || !$adaptorSftp->tersedia()){$hasil=['status'=>'memerlukan_adaptor','pesan'=>'SFTP belum dikonfigurasi. Pasang helper root, sudoers terbatas, dan SFTP_HELPER_PATH.'];$status='memerlukan_adaptor';$ditahan++;}
   else{$hasil=$adaptorSftp->buat((int)($muatan['akun_ftp_id']??0),(int)($muatan['pengguna_id']??0));$status='selesai';$selesai++;}
  }elseif($jenis==='putar_sftp'&&$operasi==='putar'){
   if(!$adaptorSftp||!$adaptorSftp->tersedia()){$hasil=['status'=>'memerlukan_adaptor','pesan'=>'Helper rotasi SFTP belum tersedia.'];$status='memerlukan_adaptor';$ditahan++;}
   else{$hasil=$adaptorSftp->putar((int)($muatan['akun_ftp_id']??0),(int)($muatan['pengguna_id']??0),(string)($muatan['kunci_publik_ssh']??''));$status='selesai';$selesai++;}
  }elseif($jenis==='cabut_sftp'&&$operasi==='cabut'){
   if(!$adaptorSftp||!$adaptorSftp->tersedia()){$hasil=['status'=>'memerlukan_adaptor','pesan'=>'Helper pencabutan SFTP belum tersedia.'];$status='memerlukan_adaptor';$ditahan++;}
   else{$hasil=$adaptorSftp->cabut((int)($muatan['akun_ftp_id']??0),(int)($muatan['pengguna_id']??0));$status='selesai';$selesai++;}
  }elseif($jenis==='provisi_surel'&&$operasi==='buat'){
   if(!$adaptorSurel->tersedia()){$hasil=['status'=>'memerlukan_adaptor','pesan'=>'Penyimpanan surel belum dikonfigurasi. Isi MAIL_STORAGE_ROOT dengan direktori absolut di luar document root yang dapat ditulis pekerja.'];$status='memerlukan_adaptor';$ditahan++;}
   else{$hasil=$adaptorSurel->buat((int)($muatan['akun_surel_id']??0),(int)($muatan['pengguna_id']??0));$status='selesai';$selesai++;}
  }else{$hasil=['status'=>'memerlukan_adaptor','pesan'=>'Belum tersedia adaptor untuk jenis pekerjaan ini.'];$status='memerlukan_adaptor';$ditahan++;}
  $simpan=$pdo->prepare("UPDATE antrean_pekerjaan SET status=?,hasil=?,selesai_pada=NOW() WHERE id=? AND status='berjalan'");
  $simpan->execute([$status,json_encode($hasil,JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE),$id]);
 }catch(Throwable $e){
  error_log('Pekerjaan '.$id.': '.$e->getMessage());$hasil=['status'=>'gagal','pesan'=>'Adaptor gagal menerapkan pekerjaan. Periksa log pekerja dan konfigurasi layanan terkait.'];$simpan=$pdo->prepare("UPDATE antrean_pekerjaan SET status='gagal',hasil=?,selesai_pada=NOW() WHERE id=? AND status='berjalan'");$simpan->execute([json_encode($hasil,JSON_UNESCAPED_UNICODE),$id]);$gagal++;
 }
}
echo "Antrean diperiksa. Selesai: {$selesai}; ditahan: {$ditahan}; gagal: {$gagal}.\n";
$pdo->query("SELECT RELEASE_LOCK('pb_panel_antrean_utama')");

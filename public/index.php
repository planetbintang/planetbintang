<?php
declare(strict_types=1);
use PlanetBintang\Panel\Inti\PangkalanData;
use PlanetBintang\Panel\Inti\Keamanan;
use PlanetBintang\Panel\Inti\Tanggapan;
use PlanetBintang\Panel\Pengendali\PengendaliApi;
use PlanetBintang\Panel\Pengendali\PengendaliMasuk;
use PlanetBintang\Panel\Pengendali\PengendaliLayanan;
use PlanetBintang\Panel\Pengendali\PengendaliSumberDaya;
use PlanetBintang\Panel\Pengendali\PengendaliBerkas;
use PlanetBintang\Panel\Pengendali\PengendaliWhm;
use PlanetBintang\Panel\Pengendali\PengendaliPengguna;
use PlanetBintang\Panel\Pengendali\PengendaliDns;
use PlanetBintang\Panel\Kompresor\KompresorHtml;
require dirname(__DIR__).'/vendor/autoload.php';
if(is_file(dirname(__DIR__).'/.env')) Dotenv\Dotenv::createImmutable(dirname(__DIR__))->safeLoad();
date_default_timezone_set('Asia/Jakarta');
session_name('PB_PANEL_SESI');
session_set_cookie_params(['httponly'=>true,'secure'=>filter_var($_ENV['SESSION_SECURE']??true,FILTER_VALIDATE_BOOL),'samesite'=>'Lax']);
session_start();
try{$pdo=PangkalanData::koneksi();}catch(Throwable $e){error_log($e->getMessage());$pdo=null;}
$jalur=parse_url($_SERVER['REQUEST_URI']??'/',PHP_URL_PATH)?:'/';
$metode=$_SERVER['REQUEST_METHOD']??'GET';
if($jalur==='/kompresor.html'){header('Location: /kompresor',true,301);exit;}
if($jalur==='/api/kesehatan'){Tanggapan::json(['status'=>$pdo?'siap':'perlu_konfigurasi','aplikasi'=>'PB Panel Kontrol','php'=>PHP_VERSION,'basis_data'=>$pdo?'terhubung':'tidak_terhubung']);}
if(!$pdo){http_response_code(503);echo 'Basis data belum terhubung. Periksa konfigurasi lingkungan.';exit;}
$masuk=new PengendaliMasuk($pdo);$api=new PengendaliApi($pdo);$layanan=new PengendaliLayanan($pdo);$sumberApi=new PengendaliSumberDaya($pdo);$whm=new PengendaliWhm($pdo);$penggunaApi=new PengendaliPengguna($pdo);$dnsApi=new PengendaliDns($pdo);$berkasApi=new PengendaliBerkas($_ENV['FILE_STORAGE_ROOT']??dirname(__DIR__).'/penyimpanan_akun');
if($jalur==='/api/masuk'&&$metode==='POST'){Keamanan::periksaToken();$masuk->masuk();}
if($jalur==='/api/keluar'&&$metode==='POST'){Keamanan::periksaToken();$masuk->keluar();}
if($jalur==='/api/ringkasan')$api->ringkasan();
if($jalur==='/api/domain'&&$metode==='GET')$api->domain();
if($jalur==='/api/domain'&&$metode==='POST')$api->buatDomain();
if($jalur==='/api/berkas')$berkasApi->proses();
if($jalur==='/api/whm/akun')$whm->akun();
if($jalur==='/api/whm/pengguna')$penggunaApi->proses();
if($jalur==='/api/dns/zona')$dnsApi->proses();
if(str_starts_with($jalur,'/api/sumber/'))$sumberApi->proses(substr($jalur,12));
if(str_starts_with($jalur,'/api/layanan/'))$layanan->tampilkan(substr($jalur,13));
$judulBagian=['/'=>'Ringkasan','/domain'=>'Domain dan Situs','/dns'=>'DNS dan Zona','/surel'=>'Akun Surel','/basis_data'=>'Basis Data','/ftp'=>'Akun FTP','/berkas'=>'Manajer Berkas','/cadangan'=>'Cadangan','/tls'=>'Sertifikat TLS','/keamanan'=>'Keamanan','/log'=>'Catatan Aktivitas','/pengaturan'=>'Pengaturan','/akun'=>'Pengguna dan Peran','/peladen'=>'Pengelolaan Peladen','/paket'=>'Paket Hosting','/pelanggan'=>'Pelanggan WHM','/kompresor'=>'Kompresor HTML'];
$tautan=['Ringkasan'=>'/','Domain'=>'/domain','DNS'=>'/dns','Surel'=>'/surel','Basis data'=>'/basis_data','FTP'=>'/ftp','Berkas'=>'/berkas','Cadangan'=>'/cadangan','TLS'=>'/tls','Keamanan'=>'/keamanan','Log'=>'/log','Akun pengguna'=>'/akun','Paket hosting'=>'/paket','Pelanggan WHM'=>'/pelanggan','Peladen'=>'/peladen','Pengaturan'=>'/pengaturan','Kompresor HTML'=>'/kompresor'];
$loader=new Twig\Loader\FilesystemLoader(dirname(__DIR__).'/tampilan');
$twig=new Twig\Environment($loader,['cache'=>false,'autoescape'=>'html']);
if($jalur==='/masuk'||empty($_SESSION['pengguna'])){if($jalur!=='/masuk'&&$metode==='GET'){header('Location: /masuk');exit;}echo $twig->render('masuk.twig',['token'=>Keamanan::token()]);exit;}
$pengguna=$_SESSION['pengguna'];
if($jalur==='/pelanggan'||$jalur==='/paket'||$jalur==='/peladen'||$jalur==='/akun')Keamanan::wajibPeran(['pemilik','administrator']);
if(!isset($judulBagian[$jalur])){$jalur='/';}
if($jalur==='/kompresor'){
 $jenis=(string)($_POST['jenis']??'standar');
 $sumber=(string)($_POST['sumber']??'');
 $hasil=null;$ukuranAwal=0;$ukuranAkhir=0;$hemat=0.0;
 if($metode==='POST'){
  Keamanan::periksaToken();
  if(strlen($sumber)>1048576){http_response_code(413);$pesanKompresor='Ukuran HTML melebihi batas 1 MiB.';}
  else{
   try{$hasil=(new KompresorHtml())->kompresi($sumber,$jenis);$ukuranAwal=strlen($sumber);$ukuranAkhir=strlen($hasil);$hemat=$ukuranAwal>0?round((1-$ukuranAkhir/$ukuranAwal)*100,2):0.0;}
   catch(\InvalidArgumentException $galat){http_response_code(422);$pesanKompresor=$galat->getMessage();}
  }
 }
 echo $twig->render('kompresor.twig',['judul'=>'Kompresor HTML','csrf'=>Keamanan::token(),'pengguna'=>$pengguna,'tautan'=>$tautan,'jenis'=>$jenis,'sumber'=>$sumber,'hasil'=>$hasil,'ukuran_awal'=>$ukuranAwal,'ukuran_akhir'=>$ukuranAkhir,'hemat'=>$hemat,'pesan'=>$pesanKompresor??null]);exit;
}
if($jalur==='/'){$q=$pdo->prepare('SELECT COUNT(*) FROM domain WHERE pengguna_id=?');$q->execute([$pengguna['id']]);$jumlah=(int)$q->fetchColumn();$ringkasan=[['nama'=>'Domain terdaftar','nilai'=>$jumlah,'keterangan'=>'Domain pada akun ini'],['nama'=>'Akun hosting','nilai'=>'—','keterangan'=>'Memerlukan adaptor peladen'],['nama'=>'Basis data','nilai'=>'—','keterangan'=>'Memerlukan adaptor mesin'],['nama'=>'Status panel','nilai'=>'Aktif','keterangan'=>'Inti aplikasi berjalan']];echo $twig->render('dasbor.twig',['judul'=>'Ringkasan','csrf'=>Keamanan::token(),'ringkasan'=>$ringkasan,'pengguna'=>$pengguna,'tautan'=>$tautan]);exit;}
$namaSumber=['/dns'=>'dns','/surel'=>'surel','/basis_data'=>'basis_data','/ftp'=>'ftp','/cadangan'=>'cadangan','/tls'=>'tls','/paket'=>'paket','/pelanggan'=>'akun_hosting','/peladen'=>'peladen'];
$definisi=[
 'dns'=>[['nama'=>'domain_id','label'=>'ID domain','jenis'=>'number'],['nama'=>'nama','label'=>'Nama catatan','jenis'=>'text'],['nama'=>'jenis','label'=>'Jenis catatan','jenis'=>'pilihan','opsi'=>['A','AAAA','CNAME','MX','TXT','NS','SRV','CAA']],['nama'=>'nilai','label'=>'Nilai catatan','jenis'=>'text'],['nama'=>'ttl','label'=>'TTL','jenis'=>'number'],['nama'=>'prioritas','label'=>'Prioritas MX','jenis'=>'number']],
 'surel'=>[['nama'=>'domain_id','label'=>'Domain','jenis'=>'number'],['nama'=>'alamat','label'=>'Alamat surel','jenis'=>'email'],['nama'=>'kata_sandi','label'=>'Kata sandi kotak surat','jenis'=>'password'],['nama'=>'kuota','label'=>'Kuota bita','jenis'=>'number']],
 'basis_data'=>[['nama'=>'nama','label'=>'Nama basis data','jenis'=>'text'],['nama'=>'mesin','label'=>'Mesin basis data','jenis'=>'pilihan','opsi'=>['mysql','mariadb']]],
 'ftp'=>[['nama'=>'nama_pengguna','label'=>'Nama pengguna FTP','jenis'=>'text'],['nama'=>'direktori','label'=>'Direktori dasar','jenis'=>'text'],['nama'=>'kuota','label'=>'Kuota bita','jenis'=>'number'],['nama'=>'kata_sandi','label'=>'Kata sandi FTP','jenis'=>'password'],['nama'=>'kunci_publik_ssh','label'=>'Kunci publik SSH (opsional untuk SFTP)','jenis'=>'textarea']],
 'cadangan'=>[['nama'=>'lokasi','label'=>'Lokasi penyimpanan cadangan','jenis'=>'text']],
 'tls'=>[['nama'=>'domain_id','label'=>'ID domain','jenis'=>'number'],['nama'=>'penyedia','label'=>'Penyedia sertifikat','jenis'=>'text']],
 'paket'=>[['nama'=>'nama','label'=>'Nama paket','jenis'=>'text'],['nama'=>'kuota_disk','label'=>'Kuota disk bita','jenis'=>'number'],['nama'=>'kuota_lalu_lintas','label'=>'Kuota lalu lintas bita','jenis'=>'number'],['nama'=>'maks_domain','label'=>'Maksimum domain','jenis'=>'number'],['nama'=>'maks_basis_data','label'=>'Maksimum basis data','jenis'=>'number'],['nama'=>'maks_surel','label'=>'Maksimum akun surel','jenis'=>'number'],['nama'=>'maks_ftp','label'=>'Maksimum akun FTP','jenis'=>'number']],
 'akun_hosting'=>[['nama'=>'pengguna_id','label'=>'ID pengguna','jenis'=>'number'],['nama'=>'paket_id','label'=>'ID paket','jenis'=>'number'],['nama'=>'nama_akun','label'=>'Nama akun hosting','jenis'=>'text'],['nama'=>'peladen','label'=>'Nama peladen','jenis'=>'text'],['nama'=>'kuota_disk','label'=>'Kuota disk bita','jenis'=>'number']],
 'peladen'=>[['nama'=>'nama','label'=>'Nama peladen','jenis'=>'text'],['nama'=>'alamat','label'=>'Alamat IP atau nama host','jenis'=>'text'],['nama'=>'jenis','label'=>'Jenis layanan','jenis'=>'pilihan','opsi'=>['linux','dns','surel','basis_data','penyimpanan']],['nama'=>'port','label'=>'Port layanan','jenis'=>'number']]
];
$sumber=$namaSumber[$jalur]??null;if($jalur==='/pelanggan')$sumber=null;
if($jalur==='/dns'){$q=$pdo->prepare('SELECT id,nama,status FROM domain WHERE pengguna_id=? ORDER BY nama');$q->execute([$pengguna['id']]);$domainPilihan=$q->fetchAll();echo $twig->render('layanan.twig',['csrf'=>Keamanan::token(),'judul'=>'DNS Manager','keterangan'=>'Kelola zona DNS domain, validasi catatan, dan pantau antrean penerapan.','pesan'=>'Perubahan disimpan ke basis data panel dan dimasukkan ke antrean. DNS publik belum berubah sampai adaptor PowerDNS atau BIND terpasang.','data'=>[],'pengguna'=>$pengguna,'tautan'=>$tautan,'sumber'=>null,'bidang'=>[],'domain_pilihan'=>$domainPilihan]);exit;}
if($jalur==='/domain'){$q=$pdo->prepare('SELECT id,nama,status,akar_dokumen,dibuat_pada FROM domain WHERE pengguna_id=? ORDER BY id DESC');$q->execute([$pengguna['id']]);$data=$q->fetchAll();$pesan=count($data).' domain ditemukan.';echo $twig->render('layanan.twig',['csrf'=>Keamanan::token(),'judul'=>'Domain dan Situs','keterangan'=>'Daftarkan domain dan kelola akar dokumen akun hosting.','pesan'=>$pesan,'data'=>$data,'pengguna'=>$pengguna,'tautan'=>$tautan,'sumber'=>null,'bidang'=>[]]);exit;}
$pesan=$jalur==='/basis_data'?'Pembuatan basis data masuk antrean provisioning MySQL/MariaDB. Nama basis data, pengguna, dan kata sandi ditampilkan setelah pekerja menyelesaikan pekerjaan.':'Data layanan dikelola dalam basis data panel. Eksekusi layanan pada sistem operasi memerlukan adaptor infrastruktur yang tervalidasi.';
if($sumber){$bidang=$definisi[$sumber]??[];$domainPilihan=[];if(in_array($sumber,['dns','surel','tls'],true)){$q=$pdo->prepare('SELECT id,nama FROM domain WHERE pengguna_id=? ORDER BY nama');$q->execute([$pengguna['id']]);$domainPilihan=$q->fetchAll();}echo $twig->render('layanan.twig',['csrf'=>Keamanan::token(),'judul'=>$judulBagian[$jalur],'keterangan'=>'Pengelolaan '.$judulBagian[$jalur].' pada PB Panel Kontrol.','pesan'=>$pesan,'data'=>[],'pengguna'=>$pengguna,'tautan'=>$tautan,'sumber'=>$sumber,'bidang'=>$bidang,'domain_pilihan'=>$domainPilihan]);exit;}
echo $twig->render('layanan.twig',['csrf'=>Keamanan::token(),'judul'=>$judulBagian[$jalur],'keterangan'=>'Pengelolaan '.$judulBagian[$jalur].' pada PB Panel Kontrol.','pesan'=>$pesan,'data'=>[],'pengguna'=>$pengguna,'tautan'=>$tautan,'sumber'=>null,'bidang'=>[]]);

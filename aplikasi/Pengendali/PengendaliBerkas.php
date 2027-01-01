<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Pengendali;
use PlanetBintang\Panel\Inti\Keamanan;
use PlanetBintang\Panel\Inti\Tanggapan;
use PlanetBintang\Panel\Keamanan\PenjagaBerkas;
final class PengendaliBerkas {
 private string $akar;
 public function __construct(string $akar){$this->akar=$akar;}
 public function proses():never {
  $u=Keamanan::wajibMasuk();if(!is_dir($this->akar)&&!mkdir($this->akar,0750,true)&&!is_dir($this->akar))Tanggapan::gagal('Penyimpanan akun tidak dapat disiapkan.',500);$rumah=$this->akar.DIRECTORY_SEPARATOR.(int)$u['id'];
  if(!is_dir($rumah)&&!mkdir($rumah,0750,true)&&!is_dir($rumah))Tanggapan::gagal('Direktori akun tidak dapat disiapkan.',500);
  $relatif=(string)($_GET['jalur']??$_POST['jalur']??'');$target=$relatif===''?$rumah:PenjagaBerkas::diDalamAkar($rumah,$relatif);
  $metode=$_SERVER['REQUEST_METHOD']??'GET';
  if($metode==='GET'&&isset($_GET['unduh']))$this->unduh($rumah,(string)$_GET['unduh']);
  if($metode==='GET')$this->daftar($rumah,$target);
  if($metode!=='POST')Tanggapan::gagal('Metode tidak didukung.',405);
  Keamanan::periksaToken();$aksi=(string)($_POST['aksi']??'');
  if($aksi==='buat_folder'){$nama=$this->namaAman((string)($_POST['nama']??''));$tujuan=$target.DIRECTORY_SEPARATOR.$nama;if(file_exists($tujuan))Tanggapan::gagal('Nama sudah digunakan.',409);if(!mkdir($tujuan,0750))Tanggapan::gagal('Folder tidak dapat dibuat.',500);Tanggapan::json(['berhasil'=>true]);}
  if($aksi==='hapus'){$nama=(string)($_POST['nama']??'');$item=PenjagaBerkas::diDalamAkar($rumah,trim($relatif.'/'.$nama,'/'));if($item===$rumah)Tanggapan::gagal('Akar penyimpanan tidak dapat dihapus.',403);if(is_dir($item)){if(count(scandir($item)?:[])>2)Tanggapan::gagal('Folder harus kosong sebelum dihapus.',409);$ok=rmdir($item);}else{$ok=is_file($item)&&unlink($item);}if(!$ok)Tanggapan::gagal('Berkas tidak dapat dihapus.',500);Tanggapan::json(['berhasil'=>true]);}
  if($aksi==='unggah'){$berkas=$_FILES['berkas']??null;if(!$berkas||$berkas['error']!==UPLOAD_ERR_OK||$berkas['size']>20971520)Tanggapan::gagal('Unggahan gagal atau melebihi batas 20 MB.');$nama=$this->namaAman((string)$berkas['name']);$tujuan=$target.DIRECTORY_SEPARATOR.$nama;if(file_exists($tujuan))Tanggapan::gagal('Berkas dengan nama tersebut sudah ada.',409);if(!move_uploaded_file($berkas['tmp_name'],$tujuan))Tanggapan::gagal('Berkas tidak dapat disimpan.',500);chmod($tujuan,0640);Tanggapan::json(['berhasil'=>true]);}
  Tanggapan::gagal('Operasi berkas tidak dikenal.',400);
 }
 private function daftar(string $rumah,string $target):never {
  $daftar=[];foreach(scandir($target)?:[] as $nama){if($nama==='.'||$nama==='..')continue;$jalur=$target.DIRECTORY_SEPARATOR.$nama;$daftar[]=['nama'=>$nama,'jenis'=>is_dir($jalur)?'folder':'berkas','ukuran'=>is_file($jalur)?filesize($jalur):0,'diubah'=>date(DATE_ATOM,filemtime($jalur)?:time())];}
  usort($daftar,fn($a,$b)=>[$a['jenis']!=='folder',$a['nama']]<=>[$b['jenis']!=='folder',$b['nama']]);$relatif=ltrim(substr($target,strlen($rumah)),'/\\');Tanggapan::json(['jalur'=>$relatif,'data'=>$daftar]);
 }
 private function unduh(string $rumah,string $relatif):never {
  $file=PenjagaBerkas::diDalamAkar($rumah,$relatif);if(!is_file($file)||is_link($file))Tanggapan::gagal('Berkas tidak ditemukan.',404);
  header('Content-Type: application/octet-stream');header('X-Content-Type-Options: nosniff');header('Content-Length: '.filesize($file));header('Content-Disposition: attachment; filename="'.rawurlencode(basename($file)).'"');readfile($file);exit;
 }
 private function namaAman(string $nama):string{$nama=trim($nama);if($nama===''||$nama==='.'||$nama==='..'||preg_match('/[\\\\\/\x00-\x1F]/u',$nama)||strlen($nama)>180)Tanggapan::gagal('Nama berkas tidak sah.');return $nama;}
}

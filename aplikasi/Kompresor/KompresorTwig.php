<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Kompresor;
use RuntimeException;
use Twig\Environment;
use Twig\Loader\FilesystemLoader;
final class KompresorTwig {
 private Environment $twig;
 public function __construct(string $akarProyek) {
  $this->twig=new Environment(new FilesystemLoader($akarProyek.'/tampilan'),['cache'=>false,'autoescape'=>'html','strict_variables'=>false]);
 }
 public function hasilkanDasbor(string $akarProyek,array $data=[]):string {
  $dasar=['judul'=>'Ringkasan','pengguna'=>['nama'=>'Pratinjau HTML'],'csrf'=>'','tautan'=>['Ringkasan'=>'/dashboard.html','Domain'=>'/domain','DNS'=>'/dns','Surel'=>'/surel','Basis data'=>'/basis_data','FTP'=>'/ftp','Berkas'=>'/berkas','Cadangan'=>'/cadangan','TLS'=>'/tls','Keamanan'=>'/keamanan','Log'=>'/log','Akun pengguna'=>'/akun','Paket hosting'=>'/paket','Pelanggan WHM'=>'/pelanggan','Peladen'=>'/peladen','Pengaturan'=>'/pengaturan','Kompresor HTML'=>'/kompresor.html'],'ringkasan'=>[['nama'=>'Domain terdaftar','nilai'=>'—','keterangan'=>'Data dinamis setelah masuk'],['nama'=>'Akun hosting','nilai'=>'—','keterangan'=>'Memerlukan adaptor peladen'],['nama'=>'Basis data','nilai'=>'—','keterangan'=>'Memerlukan adaptor mesin'],['nama'=>'Status panel','nilai'=>'HTML','keterangan'=>'Pratinjau statis']]];
  $html=$this->twig->render('dasbor.twig',array_replace_recursive($dasar,$data));
  return $this->kompresiHtml($html);
 }
 public function kompresiHtml(string $html):string {
  $html=preg_replace('/<!--[\s\S]*?-->/','',$html)??$html;
  $html=preg_replace('/>\s+</','><',$html)??$html;
  $html=preg_replace('/[\t\r\n ]{2,}/',' ',$html)??$html;
  return trim($html);
 }
 public function simpan(string $html,string $tujuan):void {
  $folder=dirname($tujuan);
  if(!is_dir($folder)&&!mkdir($folder,0755,true)&&!is_dir($folder))throw new RuntimeException('Folder keluaran tidak dapat dibuat.');
  $sementara=$tujuan.'.sementara';
  if(file_put_contents($sementara,$html,LOCK_EX)===false)throw new RuntimeException('Berkas sementara tidak dapat ditulis.');
  if(!rename($sementara,$tujuan)){@unlink($sementara);throw new RuntimeException('Berkas hasil tidak dapat dipasang.');}
 }
}

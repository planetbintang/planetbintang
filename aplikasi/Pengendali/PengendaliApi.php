<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Pengendali;
use PDO;
use PlanetBintang\Panel\Inti\Tanggapan;
use PlanetBintang\Panel\Inti\Keamanan;
final class PengendaliApi {
 public function __construct(private PDO $pdo){}
 public function kesehatan():never{Tanggapan::json(['status'=>'siap','nama'=>'PB Panel Kontrol','waktu'=>date(DATE_ATOM),'php'=>PHP_VERSION,'basis_data'=>'terhubung']);}
 public function ringkasan():never{$u=Keamanan::wajibMasuk();$q=$this->pdo->prepare('SELECT COUNT(*) FROM domain WHERE pengguna_id=?');$q->execute([$u['id']]);Tanggapan::json(['domain'=>(int)$q->fetchColumn(),'pengguna'=>$u['nama'],'status'=>'aktif']);}
 public function domain():never{$u=Keamanan::wajibMasuk();$q=$this->pdo->prepare('SELECT id,nama,status,akar_dokumen,dibuat_pada FROM domain WHERE pengguna_id=? ORDER BY id DESC');$q->execute([$u['id']]);Tanggapan::json(['data'=>$q->fetchAll()]);}
 public function buatDomain():never{$u=Keamanan::wajibMasuk();Keamanan::periksaToken();$nama=strtolower(trim((string)($_POST['nama']??'')));$akar=trim((string)($_POST['akar_dokumen']??''));if(!filter_var($nama,FILTER_VALIDATE_DOMAIN,FILTER_FLAG_HOSTNAME)||$akar===''||str_contains($akar,'..'))Tanggapan::gagal('Data domain atau direktori tidak sah.');$paket=$this->pdo->prepare("SELECT p.maks_domain FROM akun_hosting a JOIN paket_hosting p ON p.id=a.paket_id WHERE a.pengguna_id=? AND a.status='aktif' AND p.status='aktif' LIMIT 1");$paket->execute([$u['id']]);$batas=$paket->fetchColumn();if($batas===false)Tanggapan::gagal('Akun hosting aktif dengan paket aktif diperlukan untuk menambahkan domain.',403);$hitung=$this->pdo->prepare('SELECT COUNT(*) FROM domain WHERE pengguna_id=?');$hitung->execute([$u['id']]);if((int)$hitung->fetchColumn()>=(int)$batas)Tanggapan::gagal('Batas domain pada paket hosting telah tercapai.',422);$q=$this->pdo->prepare('INSERT INTO domain(pengguna_id,nama,akar_dokumen) VALUES(?,?,?)');try{$q->execute([$u['id'],$nama,$akar]);}catch(\PDOException){Tanggapan::gagal('Domain sudah terdaftar atau tidak dapat disimpan.',409);}Tanggapan::json(['berhasil'=>true,'id'=>(int)$this->pdo->lastInsertId()],201);}
}

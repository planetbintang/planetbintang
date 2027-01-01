<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Pengendali;
use PlanetBintang\Panel\Inti\Keamanan;
use PlanetBintang\Panel\Inti\Tanggapan;
final class PengendaliLayanan {
 private const BAGIAN=['dns'=>'DNS dan zona domain','surel'=>'Akun surel','basis_data'=>'Basis data','ftp'=>'Akun FTP','berkas'=>'Manajer berkas','cadangan'=>'Cadangan','tls'=>'Sertifikat TLS','keamanan'=>'Keamanan akun','peladen'=>'Pengelolaan peladen','paket'=>'Paket hosting','pelanggan'=>'Pelanggan WHM','pengguna'=>'Pengguna dan peran','log'=>'Catatan audit','pengaturan'=>'Pengaturan panel'];
 public function tampilkan(string $bagian):never{$u=Keamanan::wajibMasuk();if(!isset(self::BAGIAN[$bagian]))Tanggapan::gagal('Bagian tidak ditemukan.',404);if(in_array($bagian,['peladen','paket','pelanggan','pengguna','pengaturan'],true))Keamanan::wajibPeran(['pemilik','administrator']);Tanggapan::json(['bagian'=>$bagian,'judul'=>self::BAGIAN[$bagian],'status'=>'memerlukan_adaptor','pesan'=>'Adaptor infrastruktur belum dikonfigurasi.','data'=>[]]);}
}

<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Layanan;

use PDO;
use RuntimeException;

final class AdaptorSftp
{
    private string $helper;
    private string $sudo;
    private string $php;

    public function __construct(private PDO $pdo)
    {
        $this->helper = (string)($_ENV['SFTP_HELPER_PATH'] ?? '');
        $this->sudo = (string)($_ENV['SFTP_SUDO_PATH'] ?? '/usr/bin/sudo');
        $this->php = (string)($_ENV['SFTP_PHP_PATH'] ?? '/usr/bin/php');
        if ($this->helper === '' || $this->helper[0] !== '/' || !is_file($this->helper)) {
            throw new RuntimeException('SFTP_HELPER_PATH harus menunjuk helper sistem yang terpasang.');
        }
        if (!is_executable($this->sudo) || !is_executable($this->php)) {
            throw new RuntimeException('Sudo dan PHP CLI harus tersedia pada jalur absolut.');
        }
    }

    public function tersedia(): bool
    {
        return is_file($this->helper) && is_executable($this->sudo) && is_executable($this->php);
    }

    public function buat(int $akunFtpId, int $penggunaId): array
    {
        $q = $this->pdo->prepare(
            "SELECT a.id,a.nama_pengguna,a.pengguna_id,s.kunci_publik_ssh,s.nama_pengguna_sistem,s.status
             FROM akun_ftp a JOIN akses_sftp s ON s.akun_ftp_id=a.id
             WHERE a.id=? AND a.pengguna_id=?"
        );
        $q->execute([$akunFtpId, $penggunaId]);
        $akun = $q->fetch(PDO::FETCH_ASSOC);
        if (!$akun) {
            throw new RuntimeException('Akses SFTP tidak ditemukan untuk pelanggan ini.');
        }

        $hasil = $this->panggilHelper(['operasi'=>'buat','pengguna'=>(string)$akun['nama_pengguna_sistem'],'kunci_publik'=>(string)$akun['kunci_publik_ssh']);
        if (($hasil['status'] ?? '') !== 'aktif') {
            throw new RuntimeException('Helper SFTP mengembalikan hasil yang tidak sah.');
        }

        $simpan = $this->pdo->prepare(
            "UPDATE akses_sftp SET direktori_chroot=?,status='aktif' WHERE akun_ftp_id=?"
        );
        $simpan->execute([(string)($hasil['chroot'] ?? ''), $akunFtpId]);
        return ['status' => 'aktif', 'chroot' => $hasil['chroot'] ?? null];
    }
    public function cabut(int $akunFtpId, int $penggunaId): array
    {
        $q=$this->pdo->prepare("SELECT s.nama_pengguna_sistem FROM akses_sftp s JOIN akun_ftp a ON a.id=s.akun_ftp_id WHERE a.id=? AND a.pengguna_id=?");
        $q->execute([$akunFtpId,$penggunaId]);
        $nama=$q->fetchColumn();
        if(!$nama) throw new RuntimeException('Akses SFTP tidak ditemukan untuk pelanggan ini.');
        $hasil=$this->panggilHelper(['operasi'=>'cabut','pengguna'=>(string)$nama]);
        if(($hasil['status']??'')!=='nonaktif') throw new RuntimeException('Helper tidak mengonfirmasi pencabutan kunci.');
        $this->pdo->prepare("UPDATE akses_sftp SET status='nonaktif' WHERE akun_ftp_id=?")->execute([$akunFtpId]);
        $this->pdo->prepare("INSERT INTO riwayat_kunci_sftp(akses_sftp_id,sidik_jari_kunci,tindakan) SELECT id,sidik_jari_kunci,'dicabut' FROM akses_sftp WHERE akun_ftp_id=?")->execute([$akunFtpId]);
        return ['status'=>'nonaktif'];
    }

    public function putar(int $akunFtpId, int $penggunaId, string $kunciBaru): array
    {
        if (strlen($kunciBaru)>16384 || !preg_match('/^(ssh-ed25519|ssh-rsa|ecdsa-sha2-nistp256|ecdsa-sha2-nistp384|ecdsa-sha2-nistp521) [A-Za-z0-9+\\/=]+(?: .*)?$/',$kunciBaru)) {
            throw new RuntimeException('Kunci publik SSH baru tidak sah.');
        }
        $q=$this->pdo->prepare("SELECT s.id,s.nama_pengguna_sistem,s.sidik_jari_kunci,s.status FROM akses_sftp s JOIN akun_ftp a ON a.id=s.akun_ftp_id WHERE a.id=? AND a.pengguna_id=?");
        $q->execute([$akunFtpId,$penggunaId]);
        $akun=$q->fetch(PDO::FETCH_ASSOC);
        if(!$akun || $akun['status']!=='aktif') throw new RuntimeException('Akses SFTP aktif tidak ditemukan.');
        $sidikBaru=hash('sha256',$kunciBaru);
        if(hash_equals((string)$akun['sidik_jari_kunci'],$sidikBaru)) throw new RuntimeException('Kunci baru sama dengan kunci yang sedang digunakan.');
        $hasil=$this->panggilHelper(['operasi'=>'putar','pengguna'=>(string)$akun['nama_pengguna_sistem'],'kunci_publik'=>$kunciBaru]);
        if(($hasil['status']??'')!=='aktif') throw new RuntimeException('Helper tidak mengonfirmasi rotasi kunci.');
        $this->pdo->beginTransaction();
        try {
            $this->pdo->prepare("INSERT INTO riwayat_kunci_sftp(akses_sftp_id,sidik_jari_kunci,tindakan) VALUES(?,?,'dicabut')")->execute([(int)$akun['id'],(string)$akun['sidik_jari_kunci']]);
            $this->pdo->prepare("UPDATE akses_sftp SET sidik_jari_kunci=?,kunci_publik_ssh=?,status='aktif' WHERE id=?")->execute([$sidikBaru,$kunciBaru,(int)$akun['id']]);
            $this->pdo->prepare("INSERT INTO riwayat_kunci_sftp(akses_sftp_id,sidik_jari_kunci,tindakan) VALUES(?,?,'ditambahkan')")->execute([(int)$akun['id'],$sidikBaru]);
            $this->pdo->commit();
        } catch (\\Throwable $e) {
            if($this->pdo->inTransaction()) $this->pdo->rollBack();
            throw $e;
        }
        return ['status'=>'aktif','sidik_jari'=>$sidikBaru];
    }

    public function putar(int $akunFtpId, int $penggunaId, string $kunciBaru): array
    {
        if (strlen($kunciBaru)>16384 || !preg_match('/^(ssh-ed25519|ssh-rsa|ecdsa-sha2-nistp256|ecdsa-sha2-nistp384|ecdsa-sha2-nistp521) [A-Za-z0-9+\/=]+(?: .*)?$/',$kunciBaru)) {
            throw new RuntimeException('Kunci publik SSH baru tidak sah.');
        }
        $q=$this->pdo->prepare("SELECT s.id,s.nama_pengguna_sistem,s.sidik_jari_kunci,s.status FROM akses_sftp s JOIN akun_ftp a ON a.id=s.akun_ftp_id WHERE a.id=? AND a.pengguna_id=?");
        $q->execute([$akunFtpId,$penggunaId]);
        $akun=$q->fetch(PDO::FETCH_ASSOC);
        if(!$akun || $akun['status']!=='aktif') throw new RuntimeException('Akses SFTP aktif tidak ditemukan.');
        $sidikBaru=hash('sha256',$kunciBaru);
        if(hash_equals((string)$akun['sidik_jari_kunci'],$sidikBaru)) throw new RuntimeException('Kunci baru sama dengan kunci yang sedang digunakan.');
        $hasil=$this->panggilHelper(['operasi'=>'putar','pengguna'=>(string)$akun['nama_pengguna_sistem'],'kunci_publik'=>$kunciBaru]);
        if(($hasil['status']??'')!=='aktif') throw new RuntimeException('Helper tidak mengonfirmasi rotasi kunci.');
        $this->pdo->beginTransaction();
        try {
            $this->pdo->prepare("INSERT INTO riwayat_kunci_sftp(akses_sftp_id,sidik_jari_kunci,tindakan) VALUES(?,?,'dicabut')")->execute([(int)$akun['id'],(string)$akun['sidik_jari_kunci']]);
            $this->pdo->prepare("UPDATE akses_sftp SET sidik_jari_kunci=?,kunci_publik_ssh=?,status='aktif' WHERE id=?")->execute([$sidikBaru,$kunciBaru,(int)$akun['id']]);
            $this->pdo->prepare("INSERT INTO riwayat_kunci_sftp(akses_sftp_id,sidik_jari_kunci,tindakan) VALUES(?,?,'ditambahkan')")->execute([(int)$akun['id'],$sidikBaru]);
            $this->pdo->commit();
        } catch (\Throwable $e) {
            if($this->pdo->inTransaction()) $this->pdo->rollBack();
            throw $e;
        }
        return ['status'=>'aktif','sidik_jari'=>$sidikBaru];
    }

    private function panggilHelper(array $muatan): array
    {
        $perintah=[$this->sudo,'-n',$this->php,$this->helper];
        $deskriptor=[0=>['pipe','r'],1=>['pipe','w'],2=>['pipe','w']];
        $proses=proc_open($perintah,$deskriptor,$pipa,null,['PATH'=>'/usr/sbin:/usr/bin:/sbin:/bin']);
        if(!is_resource($proses)) throw new RuntimeException('Helper SFTP tidak dapat dijalankan.');
        fwrite($pipa[0],json_encode($muatan,JSON_UNESCAPED_SLASHES|JSON_THROW_ON_ERROR));fclose($pipa[0]);
        $keluaran=stream_get_contents($pipa[1]);fclose($pipa[1]);
        $galat=stream_get_contents($pipa[2]);fclose($pipa[2]);
        $kode=proc_close($proses);
        if($kode!==0) throw new RuntimeException('Helper SFTP gagal: '.substr((string)$galat,0,500));
        $hasil=json_decode((string)$keluaran,true);
        if(!is_array($hasil)) throw new RuntimeException('Keluaran helper SFTP tidak sah.');
        return $hasil;
    }

}

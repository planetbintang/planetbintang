<?php
declare(strict_types=1);
namespace PlanetBintang\Panel\Layanan;

use PDO;
use RuntimeException;

final class AdaptorFtp
{
    private string $akar;

    public function __construct(private PDO $pdo)
    {
        $akar = trim((string)($_ENV['FTP_STORAGE_ROOT'] ?? ''));
        if ($akar === '' || $akar[0] !== '/') {
            throw new RuntimeException('FTP_STORAGE_ROOT harus berupa jalur absolut.');
        }
        if (!is_dir($akar) || !is_writable($akar)) {
            throw new RuntimeException('Akar penyimpanan FTP harus tersedia dan dapat ditulis pekerja.');
        }
        $nyata = realpath($akar);
        if ($nyata === false) {
            throw new RuntimeException('Akar penyimpanan FTP tidak dapat diverifikasi.');
        }
        $this->akar = rtrim($nyata, DIRECTORY_SEPARATOR);
    }

    public function tersedia(): bool
    {
        return is_dir($this->akar) && is_writable($this->akar);
    }

    public function buat(int $akunId, int $penggunaId): array
    {
        if ($akunId < 1 || $penggunaId < 1) {
            throw new RuntimeException('Identitas akun FTP tidak sah.');
        }

        $q = $this->pdo->prepare(
            'SELECT a.id,a.pengguna_id,a.nama_pengguna,a.status,x.status AS status_akses
             FROM akun_ftp a JOIN akses_ftp x ON x.akun_ftp_id=a.id
             WHERE a.id=? AND a.pengguna_id=? FOR UPDATE'
        );
        $this->pdo->beginTransaction();
        try {
            $q->execute([$akunId, $penggunaId]);
            $akun = $q->fetch(PDO::FETCH_ASSOC);
            if (!$akun) {
                throw new RuntimeException('Akun FTP tidak ditemukan untuk pelanggan ini.');
            }
            if ($akun['status_akses'] === 'aktif') {
                $this->pdo->commit();
                return ['status' => 'aktif', 'pesan' => 'Akun FTPS sudah tersedia.'];
            }

            $nama = (string)$akun['nama_pengguna'];
            if (!preg_match('/^[a-z][a-z0-9_.]{2,63}$/', $nama)) {
                throw new RuntimeException('Nama pengguna FTP tidak memenuhi aturan sistem.');
            }

            $jalur = $this->akar . DIRECTORY_SEPARATOR . 'pelanggan_' . $penggunaId . DIRECTORY_SEPARATOR . $nama;
            $induk = dirname($jalur);
            if (!is_dir($induk) && !mkdir($induk, 0750, true) && !is_dir($induk)) {
                throw new RuntimeException('Direktori pelanggan FTP tidak dapat dibuat.');
            }
            if (!is_dir($jalur) && !mkdir($jalur, 0750, true) && !is_dir($jalur)) {
                throw new RuntimeException('Direktori akar akun FTP tidak dapat dibuat.');
            }
            $nyata = realpath($jalur);
            if ($nyata === false || !str_starts_with($nyata . DIRECTORY_SEPARATOR, $this->akar . DIRECTORY_SEPARATOR)) {
                throw new RuntimeException('Direktori FTP keluar dari akar penyimpanan yang diizinkan.');
            }

            $ubah = $this->pdo->prepare(
                "UPDATE akses_ftp SET direktori_akar=?,status='aktif' WHERE akun_ftp_id=?"
            );
            $ubah->execute([$nyata, $akunId]);
            $ubahAkun = $this->pdo->prepare("UPDATE akun_ftp SET direktori=?,status='aktif' WHERE id=? AND pengguna_id=?");
            $ubahAkun->execute([$nyata, $akunId, $penggunaId]);
            $this->pdo->commit();
            return ['status' => 'aktif', 'direktori' => $nyata, 'pesan' => 'Direktori akun FTPS telah disiapkan.'];
        } catch (\Throwable $e) {
            if ($this->pdo->inTransaction()) {
                $this->pdo->rollBack();
            }
            throw $e;
        }
    }
}

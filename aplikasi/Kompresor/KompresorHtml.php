<?php
declare(strict_types=1);

namespace PlanetBintang\Panel\Kompresor;

use InvalidArgumentException;

/**
 * Pemadat HTML konservatif. Tidak mengubah atribut, isi skrip, gaya, atau
 * elemen yang peka terhadap spasi.
 */
final class KompresorHtml
{
    private const JENIS = ['ringan', 'standar', 'padat'];
    private const ELEMEN_PEKAS = ['pre', 'textarea', 'script', 'style', 'code', 'svg'];

    public function jenisTersedia(): array
    {
        return [
            'ringan' => 'Menghapus komentar biasa dan spasi antartag.',
            'standar' => 'Kompresi ringan dengan perapian spasi teks di luar elemen peka.',
            'padat' => 'Kompresi standar dan penghapusan komentar nonkondisional.',
        ];
    }

    public function kompresi(string $html, string $jenis = 'standar'): string
    {
        if (!in_array($jenis, self::JENIS, true)) {
            throw new InvalidArgumentException('Jenis kompresi HTML tidak dikenal.');
        }

        if ($jenis !== 'standar') {
            $html = preg_replace_callback('/<!--[\s\S]*?-->/', static function (array $c): string {
                $isi = $c[0];
                if (preg_match('/^<!--[\s]*(?:\[if|!|\[endif)/i', $isi)) {
                    return $isi;
                }
                return '';
            }, $html) ?? $html;
        }

        if ($jenis === 'ringan') {
            return trim(preg_replace('/>\s+</u', '><', $html) ?? $html);
        }

        $keluaran = '';
        $posisi = 0;
        $panjang = strlen($html);
        $dalamPekas = null;

        while ($posisi < $panjang) {
            if ($dalamPekas !== null) {
                $polaTutup = '~</' . preg_quote($dalamPekas, '~') . '\s*>~i';
                if (preg_match($polaTutup, $html, $cocok, PREG_OFFSET_CAPTURE, $posisi)) {
                    $akhir = $cocok[0][1] + strlen($cocok[0][0]);
                    $keluaran .= substr($html, $posisi, $akhir - $posisi);
                    $posisi = $akhir;
                    $dalamPekas = null;
                    continue;
                }
                $keluaran .= substr($html, $posisi);
                break;
            }

            $awalTag = strpos($html, '<', $posisi);
            if ($awalTag === false) {
                $teks = substr($html, $posisi);
                $keluaran .= $this->rapikanTeks($teks);
                break;
            }

            if ($awalTag > $posisi) {
                $keluaran .= $this->rapikanTeks(substr($html, $posisi, $awalTag - $posisi));
            }

            if (substr($html, $awalTag, 4) === '<!--') {
                $akhirKomentar = strpos($html, '-->', $awalTag + 4);
                if ($akhirKomentar === false) {
                    $keluaran .= substr($html, $awalTag);
                    break;
                }
                $komentar = substr($html, $awalTag, $akhirKomentar + 3 - $awalTag);
                if ($jenis === 'standar' || preg_match('/^<!--[\s]*(?:\[if|!|\[endif)/i', $komentar)) {
                    $keluaran .= $komentar;
                }
                $posisi = $akhirKomentar + 3;
                continue;
            }

            $akhirTag = strpos($html, '>', $awalTag + 1);
            if ($akhirTag === false) {
                $keluaran .= substr($html, $awalTag);
                break;
            }
            $tag = substr($html, $awalTag, $akhirTag + 1 - $awalTag);
            $keluaran .= $tag;
            if (preg_match('/^<([a-z][a-z0-9:-]*)\b/i', $tag, $nama)
                && !preg_match('~/\s*>$~', $tag)) {
                $calon = strtolower($nama[1]);
                if (in_array($calon, self::ELEMEN_PEKAS, true)) {
                    $dalamPekas = $calon;
                }
            }
            $posisi = $akhirTag + 1;
        }

        $hasil = preg_replace('/>\s+</u', '><', $keluaran) ?? $keluaran;
        return trim($hasil);
    }

    private function rapikanTeks(string $teks): string
    {
        return preg_replace('/[\t\r\n ]+/u', ' ', $teks) ?? $teks;
    }
}

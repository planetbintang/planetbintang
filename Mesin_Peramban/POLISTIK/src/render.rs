//! Penghubung hasil tata letak dengan daftar perintah gambar.

use crate::{dom, gambar, mesin::DokumenSiapTampil};

#[derive(Debug, Clone)]
pub struct HasilGambar {
    pub perintah: Vec<gambar::PerintahGambar>,
    pub jumlah_teks: usize,
}

/// Membuat perintah gambar teks dari simpul yang memiliki kotak tata letak.
pub fn bentuk(dokumen: &DokumenSiapTampil) -> HasilGambar {
    let mut perintah = Vec::new();
    let mut jumlah_teks = 0;
    for letak in &dokumen.tata_letak {
        if let Some(simpul) = cari(&dokumen.pohon, &letak.jalur) {
            if let dom::JenisSimpul::Teks(teks) = &simpul.jenis {
                if !teks.trim().is_empty() {
                    perintah.extend(gambar::susun_teks(teks, letak.kotak));
                    jumlah_teks += 1;
                }
            }
        }
    }
    HasilGambar { perintah, jumlah_teks }
}

fn cari<'a>(akar: &'a dom::Simpul, jalur: &[usize]) -> Option<&'a dom::Simpul> {
    let mut kini = akar;
    for indeks in jalur { kini = kini.anak.get(*indeks)?; }
    Some(kini)
}

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test]
    fn membentuk_daftar_gambar_dari_dokumen() {
        let dokumen = crate::mesin::proses("<main><p>PlanetBintang</p></main>", "", 800.0);
        let hasil = bentuk(&dokumen);
        assert_eq!(hasil.jumlah_teks, 1);
        assert!(!hasil.perintah.is_empty());
    }
}

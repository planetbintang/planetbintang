//! Pengatur alur penguraian dokumen dan tata letak awal.
use crate::{css, dom, html, tata_letak};

#[derive(Debug, Clone)]
pub struct DokumenSiapTampil {
    pub pohon: dom::Simpul,
    pub aturan_gaya: Vec<css::AturanGaya>,
    pub tata_letak: Vec<tata_letak::LetakSimpul>,
}

/// Memproses sumber HTML dan CSS menjadi pohon serta kotak tata letak dasar.
pub fn proses(sumber_html: &str, sumber_css: &str, lebar: f32) -> DokumenSiapTampil {
    let token = html::uraikan(sumber_html);
    let pohon = dom::bangun(&token);
    let aturan_gaya = css::uraikan(sumber_css);
    let tata_letak = tata_letak::hitung(&pohon, lebar, 24.0);
    DokumenSiapTampil { pohon, aturan_gaya, tata_letak }
}

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test]
    fn memproses_dokumen_dasar() {
        let hasil = proses("<main><p>PlanetBintang</p></main>", "p { color: blue; }", 900.0);
        assert_eq!(hasil.pohon.jumlah_simpul(), 4);
        assert_eq!(hasil.aturan_gaya.len(), 1);
        assert_eq!(hasil.tata_letak.len(), 3);
    }
}

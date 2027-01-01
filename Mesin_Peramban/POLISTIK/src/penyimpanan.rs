//! Penyimpanan sesi sementara; bukan penyimpanan persisten situs.
use std::collections::HashMap;

#[derive(Debug, Default, Clone)]
pub struct PenyimpananSementara { nilai: HashMap<String, String> }
impl PenyimpananSementara {
    pub fn simpan(&mut self, kunci: impl Into<String>, nilai: impl Into<String>) {
        self.nilai.insert(kunci.into(), nilai.into());
    }
    pub fn baca(&self, kunci: &str) -> Option<&str> { self.nilai.get(kunci).map(String::as_str) }
    pub fn hapus(&mut self, kunci: &str) -> bool { self.nilai.remove(kunci).is_some() }
    pub fn bersihkan(&mut self) { self.nilai.clear(); }
    pub fn jumlah(&self) -> usize { self.nilai.len() }
}

/// Kontrak penyimpanan persisten yang kelak diimplementasikan lapisan platform.
pub trait PenyimpananPersisten {
    type Kesalahan;
    fn tulis(&mut self, asal: &str, kunci: &str, nilai: &[u8]) -> Result<(), Self::Kesalahan>;
    fn baca(&self, asal: &str, kunci: &str) -> Result<Option<Vec<u8>>, Self::Kesalahan>;
    fn hapus_asal(&mut self, asal: &str) -> Result<(), Self::Kesalahan>;
}

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test] fn menyimpan_dan_menghapus_nilai() {
        let mut simpan = PenyimpananSementara::default();
        simpan.simpan("tema", "putih_biru");
        assert_eq!(simpan.baca("tema"), Some("putih_biru"));
        assert!(simpan.hapus("tema"));
    }
}

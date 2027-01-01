//! Pemisahan konteks situs pada tingkat pengelola; bukan isolasi OS.
use std::collections::BTreeMap;
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct KonteksSitus { pub asal: String, pub nomor: u64, pub aktif: bool }
#[derive(Debug, Default)]
pub struct PengelolaProses { konteks: BTreeMap<String, KonteksSitus>, berikutnya: u64 }
impl PengelolaProses {
    pub fn buat_konteks(&mut self, asal: &str) -> Result<&KonteksSitus, &'static str> {
        if !asal.starts_with("https://") && !asal.starts_with("pb://") { return Err("Asal situs tidak sah"); }
        if !self.konteks.contains_key(asal) {
            self.berikutnya += 1;
            self.konteks.insert(asal.into(), KonteksSitus { asal: asal.into(), nomor: self.berikutnya, aktif: true });
        }
        Ok(self.konteks.get(asal).expect("konteks baru tersedia"))
    }
    pub fn hentikan(&mut self, asal: &str) -> bool {
        if let Some(k) = self.konteks.get_mut(asal) { k.aktif = false; true } else { false }
    }
    pub fn jumlah(&self) -> usize { self.konteks.len() }
}

//! Izin perangkat dan situs dengan keputusan tertutup secara bawaan.
use std::collections::BTreeMap;
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub enum JenisIzin { Kamera, Mikrofon, Lokasi, Pemberitahuan, Unduhan }
#[derive(Debug, Default)]
pub struct PengelolaIzin { izin: BTreeMap<(String, JenisIzin), bool> }
impl PengelolaIzin {
    pub fn tetapkan(&mut self, asal: &str, jenis: JenisIzin, diizinkan: bool) {
        self.izin.insert((asal.into(), jenis), diizinkan);
    }
    pub fn periksa(&self, asal: &str, jenis: JenisIzin) -> bool {
        self.izin.get(&(asal.into(), jenis)).copied().unwrap_or(false)
    }
    pub fn cabut_asal(&mut self, asal: &str) {
        self.izin.retain(|(nama, _), _| nama != asal);
    }
}

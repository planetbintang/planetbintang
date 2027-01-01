//! Cache memori terbatas untuk data sementara.
use std::collections::BTreeMap;
#[derive(Debug)]
pub struct CacheMemori { data: BTreeMap<String, Vec<u8>>, batas: usize, terpakai: usize }
impl CacheMemori {
    pub fn baru(batas: usize) -> Self { Self { data: BTreeMap::new(), batas, terpakai: 0 } }
    pub fn simpan(&mut self, kunci: String, nilai: Vec<u8>) -> bool {
        let lama = self.data.get(&kunci).map(Vec::len).unwrap_or(0);
        let baru = self.terpakai.saturating_sub(lama).saturating_add(nilai.len());
        if baru > self.batas { return false; }
        self.terpakai = baru;
        self.data.insert(kunci, nilai);
        true
    }
    pub fn baca(&self, kunci: &str) -> Option<&[u8]> { self.data.get(kunci).map(Vec::as_slice) }
    pub fn hapus(&mut self, kunci: &str) -> bool {
        if let Some(nilai) = self.data.remove(kunci) { self.terpakai -= nilai.len(); true } else { false }
    }
    pub fn ukuran(&self) -> usize { self.terpakai }
}

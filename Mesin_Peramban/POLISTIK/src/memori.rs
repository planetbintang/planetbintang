//! Anggaran penggunaan memori untuk membatasi subsistem.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AnggaranMemori { batas_bita: usize, terpakai_bita: usize }
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct MemoriPenuh;
impl AnggaranMemori {
    pub fn baru(batas_bita: usize) -> Self { Self { batas_bita, terpakai_bita: 0 } }
    pub fn catat(&mut self, jumlah: usize) -> Result<(), MemoriPenuh> {
        let berikutnya = self.terpakai_bita.checked_add(jumlah).ok_or(MemoriPenuh)?;
        if berikutnya > self.batas_bita { return Err(MemoriPenuh); }
        self.terpakai_bita = berikutnya; Ok(())
    }
    pub fn lepaskan(&mut self, jumlah: usize) { self.terpakai_bita = self.terpakai_bita.saturating_sub(jumlah); }
    pub fn terpakai(&self) -> usize { self.terpakai_bita }
    pub fn tersisa(&self) -> usize { self.batas_bita.saturating_sub(self.terpakai_bita) }
}
#[cfg(test)]
mod pengujian {
    use super::*;
    #[test] fn menolak_penggunaan_di_atas_batas() {
        let mut memori = AnggaranMemori::baru(8);
        assert!(memori.catat(9).is_err());
        assert_eq!(memori.terpakai(), 0);
    }
}

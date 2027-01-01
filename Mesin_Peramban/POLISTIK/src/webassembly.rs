//! Kontrak mesin WebAssembly tanpa mengaku memiliki pelaksana.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum StatusWebAssembly { BelumTersedia, Siap }
pub trait PelaksanaWebAssembly {
    type Kesalahan;
    fn periksa_modul(&self, isi: &[u8]) -> Result<(), Self::Kesalahan>;
    fn jalankan_modul(&mut self, isi: &[u8], batas_bahan_bakar: u64) -> Result<Vec<u8>, Self::Kesalahan>;
}
pub fn status_mesin() -> StatusWebAssembly { StatusWebAssembly::BelumTersedia }

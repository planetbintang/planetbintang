//! Kontrak pencarian nama domain. Pelaksana DNS belum dipasang.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CatatanAlamat { pub nama_host: String, pub alamat_ip: Vec<String>, pub masa_hidup: u32 }
pub trait PelaksanaDns {
    type Kesalahan;
    fn cari(&self, nama_host: &str) -> Result<CatatanAlamat, Self::Kesalahan>;
}
pub fn status_pelaksana() -> &'static str { "Belum tersedia; gunakan pelaksana DNS terverifikasi pada lapisan jaringan." }

//! Kontrak TLS. Jangan kirim data jaringan sebelum verifikasi sertifikat aktif.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct HasilVerifikasi { pub nama_host_cocok: bool, pub rantai_sah: bool, pub belum_kedaluwarsa: bool }
impl HasilVerifikasi {
    pub fn sah(&self) -> bool { self.nama_host_cocok && self.rantai_sah && self.belum_kedaluwarsa }
}
pub trait PelaksanaTls {
    type Kesalahan;
    fn sambungkan_aman(&self, nama_host: &str) -> Result<(), Self::Kesalahan>;
}
pub fn status_pelaksana() -> &'static str { "Belum tersedia; koneksi aman belum boleh dinyatakan aktif." }

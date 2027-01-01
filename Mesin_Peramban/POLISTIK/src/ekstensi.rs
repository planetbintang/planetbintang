//! Pendaftaran penghubung ekstensi internal PlanetBintang.
use std::collections::BTreeMap;

#[derive(Debug, Default, Clone)]
pub struct DaftarEkstensi { alamat: BTreeMap<String, String> }
impl DaftarEkstensi {
    pub fn daftarkan(&mut self, alamat: &str, nama: &str) -> Result<(), &'static str> {
        if !alamat.starts_with("pb://") || alamat.len() <= 5 { return Err("Alamat PB tidak sah"); }
        if nama.trim().is_empty() { return Err("Nama ekstensi wajib diisi"); }
        self.alamat.insert(alamat.to_string(), nama.to_string());
        Ok(())
    }
    pub fn cari(&self, alamat: &str) -> Option<&str> { self.alamat.get(alamat).map(String::as_str) }
    pub fn jumlah(&self) -> usize { self.alamat.len() }
}
#[cfg(test)]
mod pengujian {
    use super::*;
    #[test] fn mendaftarkan_jalur_pb() {
        let mut daftar = DaftarEkstensi::default();
        assert!(daftar.daftarkan("pb://beranda", "Beranda").is_ok());
        assert_eq!(daftar.cari("pb://beranda"), Some("Beranda"));
    }
}

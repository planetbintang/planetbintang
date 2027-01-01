//! Kebijakan dasar sebelum alamat dijalankan.

use crate::alamat::{Alamat, Skema};

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum KeputusanNavigasi {
    Izinkan,
    Tolak(String),
}

#[derive(Debug, Clone)]
pub struct KebijakanNavigasi {
    pub izinkan_http: bool,
    pub izinkan_https: bool,
    pub izinkan_pb: bool,
    pub host_diblokir: Vec<String>,
}

impl Default for KebijakanNavigasi {
    fn default() -> Self {
        Self {
            izinkan_http: false,
            izinkan_https: true,
            izinkan_pb: true,
            host_diblokir: Vec::new(),
        }
    }
}

impl KebijakanNavigasi {
    /// Memeriksa skema dan daftar host sebelum sesi menerima alamat.
    pub fn periksa(&self, alamat: &Alamat) -> KeputusanNavigasi {
        if self.host_diblokir.iter().any(|host| host == &alamat.nama_host) {
            return KeputusanNavigasi::Tolak("Host masuk daftar larangan".into());
        }

        let diizinkan = match alamat.skema {
            Skema::Http => self.izinkan_http,
            Skema::Https => self.izinkan_https,
            Skema::Pb => self.izinkan_pb,
        };

        if diizinkan {
            KeputusanNavigasi::Izinkan
        } else {
            KeputusanNavigasi::Tolak("Skema tidak diizinkan oleh kebijakan".into())
        }
    }
}

#[cfg(test)]
mod pengujian {
    use super::*;
    use crate::alamat::Alamat;

    #[test]
    fn menolak_http_tanpa_izin_eksplisit() {
        let kebijakan = KebijakanNavigasi::default();
        let alamat = Alamat::uraikan("http://contoh.id").unwrap();
        assert!(matches!(kebijakan.periksa(&alamat), KeputusanNavigasi::Tolak(_)));
    }

    #[test]
    fn menolak_host_yang_diblokir() {
        let mut kebijakan = KebijakanNavigasi::default();
        kebijakan.host_diblokir.push("berbahaya.id".into());
        let alamat = Alamat::uraikan("https://berbahaya.id").unwrap();
        assert!(matches!(kebijakan.periksa(&alamat), KeputusanNavigasi::Tolak(_)));
    }
}

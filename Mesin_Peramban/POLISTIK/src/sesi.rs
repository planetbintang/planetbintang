//! Pengelolaan sesi dan riwayat navigasi.

use crate::alamat::{Alamat, KesalahanAlamat};
use crate::kebijakan::{KeputusanNavigasi, KebijakanNavigasi};

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct HasilNavigasi {
    pub alamat: Alamat,
    pub nomor_riwayat: usize,
}

#[derive(Debug, Clone)]
pub struct SesiPeramban {
    kebijakan: KebijakanNavigasi,
    riwayat: Vec<Alamat>,
    posisi: Option<usize>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum KesalahanNavigasi {
    Alamat(KesalahanAlamat),
    Ditolak(String),
}

impl From<KesalahanAlamat> for KesalahanNavigasi {
    fn from(kesalahan: KesalahanAlamat) -> Self {
        Self::Alamat(kesalahan)
    }
}

impl SesiPeramban {
    pub fn baru(kebijakan: KebijakanNavigasi) -> Self {
        Self { kebijakan, riwayat: Vec::new(), posisi: None }
    }

    /// Menambahkan alamat setelah lolos pemeriksaan kebijakan.
    pub fn buka(&mut self, teks: &str) -> Result<HasilNavigasi, KesalahanNavigasi> {
        let alamat = Alamat::uraikan(teks)?;
        match self.kebijakan.periksa(&alamat) {
            KeputusanNavigasi::Izinkan => {}
            KeputusanNavigasi::Tolak(pesan) => return Err(KesalahanNavigasi::Ditolak(pesan)),
        }

        if let Some(posisi) = self.posisi {
            self.riwayat.truncate(posisi + 1);
        }
        self.riwayat.push(alamat.clone());
        let posisi = self.riwayat.len() - 1;
        self.posisi = Some(posisi);

        Ok(HasilNavigasi { alamat, nomor_riwayat: posisi + 1 })
    }

    pub fn kembali(&mut self) -> Option<&Alamat> {
        let posisi = self.posisi?;
        if posisi == 0 {
            return self.riwayat.first();
        }
        self.posisi = Some(posisi - 1);
        self.riwayat.get(posisi - 1)
    }

    pub fn maju(&mut self) -> Option<&Alamat> {
        let posisi = self.posisi?;
        if posisi + 1 >= self.riwayat.len() {
            return self.riwayat.get(posisi);
        }
        self.posisi = Some(posisi + 1);
        self.riwayat.get(posisi + 1)
    }

    pub fn alamat_aktif(&self) -> Option<&Alamat> {
        self.posisi.and_then(|posisi| self.riwayat.get(posisi))
    }

    pub fn jumlah_riwayat(&self) -> usize {
        self.riwayat.len()
    }
}

impl Default for SesiPeramban {
    fn default() -> Self {
        Self::baru(KebijakanNavigasi::default())
    }
}

#[cfg(test)]
mod pengujian {
    use super::*;

    #[test]
    fn menyimpan_dan_mundur_dalam_riwayat() {
        let mut sesi = SesiPeramban::default();
        sesi.buka("https://planetbintang.com").unwrap();
        sesi.buka("pb://beranda").unwrap();
        assert_eq!(sesi.jumlah_riwayat(), 2);
        assert_eq!(sesi.kembali().unwrap().nama_host, "planetbintang.com");
    }

    #[test]
    fn tidak_menyimpan_alamat_yang_ditolak() {
        let mut sesi = SesiPeramban::default();
        assert!(sesi.buka("http://planetbintang.com").is_err());
        assert_eq!(sesi.jumlah_riwayat(), 0);
    }
}

//! Kontrak mesin eksekusi skrip yang berjalan dalam lingkungan terisolasi.
//! Mesin JavaScript belum ditanamkan; statusnya tetap belum tersedia.

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct BatasEksekusi {
    pub waktu_maksimum_milidetik: u64,
    pub memori_maksimum_bita: usize,
    pub izinkan_jaringan: bool,
    pub izinkan_berkas: bool,
}

impl Default for BatasEksekusi {
    fn default() -> Self {
        Self {
            waktu_maksimum_milidetik: 1000,
            memori_maksimum_bita: 16 * 1024 * 1024,
            izinkan_jaringan: false,
            izinkan_berkas: false,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct HasilEksekusi {
    pub keluaran: String,
    pub kesalahan: Option<String>,
    pub waktu_pakai_milidetik: u64,
}

pub trait MesinSkrip {
    type Kesalahan;
    fn jalankan(&mut self, sumber: &str, batas: &BatasEksekusi) -> Result<HasilEksekusi, Self::Kesalahan>;
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum StatusMesinSkrip { BelumTerpasang, Siap, Dinonaktifkan }

pub fn status_awal() -> StatusMesinSkrip { StatusMesinSkrip::BelumTerpasang }

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test]
    fn akses_jaringan_dan_berkas_ditolak_secara_bawaan() {
        let batas = BatasEksekusi::default();
        assert!(!batas.izinkan_jaringan);
        assert!(!batas.izinkan_berkas);
        assert_eq!(status_awal(), StatusMesinSkrip::BelumTerpasang);
    }
}

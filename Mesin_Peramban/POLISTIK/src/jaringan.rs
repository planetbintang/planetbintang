//! Bentuk permintaan jaringan dan batas transport.
use crate::alamat::{Alamat, Skema};

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Permintaan {
    pub metode: String,
    pub alamat: Alamat,
    pub kepala: Vec<(String, String)>,
}
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum KesalahanJaringan { SkemaTidakAman, MetodeTidakSah, TransportBelumTersedia }

impl Permintaan {
    pub fn baru(metode: &str, alamat: Alamat) -> Result<Self, KesalahanJaringan> {
        let metode = metode.trim().to_ascii_uppercase();
        if !matches!(metode.as_str(), "GET"|"HEAD"|"POST"|"PUT"|"DELETE"|"OPTIONS") {
            return Err(KesalahanJaringan::MetodeTidakSah);
        }
        if !matches!(alamat.skema, Skema::Https) {
            return Err(KesalahanJaringan::SkemaTidakAman);
        }
        Ok(Self { metode, alamat, kepala: vec![("Accept".into(), "text/html,application/xhtml+xml".into())] })
    }
}

/// Transport wajib menerapkan verifikasi sertifikat dan nama host.
pub trait TransportAman {
    type Jawaban;
    type Kesalahan;
    fn kirim(&self, permintaan: &Permintaan) -> Result<Self::Jawaban, Self::Kesalahan>;
}

/// Penanda eksplisit bahwa belum ada transport TLS bawaan yang siap dipakai.
pub fn status_transport() -> KesalahanJaringan { KesalahanJaringan::TransportBelumTersedia }

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test] fn menolak_http_tanpa_tls() {
        let alamat = Alamat::uraikan("http://planetbintang.com").unwrap();
        assert_eq!(Permintaan::baru("GET", alamat), Err(KesalahanJaringan::SkemaTidakAman));
    }
}

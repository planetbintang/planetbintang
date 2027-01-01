//! Kontrak mesin JavaScript; tidak mengeksekusi skrip tanpa mesin teruji.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum StatusSkrip { TidakTersedia, DitolakKebijakan, Selesai }
pub trait PelaksanaSkrip {
    type Kesalahan;
    fn jalankan(&mut self, sumber: &str, batas_waktu_milidetik: u64) -> Result<String, Self::Kesalahan>;
}
pub fn status_mesin() -> StatusSkrip { StatusSkrip::TidakTersedia }

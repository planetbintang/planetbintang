//! Kontrak penghubung mesin dengan layar, masukan, dan jam sistem.

use crate::gambar::PerintahGambar;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct UkuranLayar { pub lebar: u32, pub tinggi: u32, pub skala: u16 }

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum PeristiwaMasukan {
    TekanTombol { kode: String },
    LepasTombol { kode: String },
    TekanPenunjuk { x: i32, y: i32, tombol: u8 },
    GerakPenunjuk { x: i32, y: i32 },
    Gulir { mendatar: i32, tegak: i32 },
    UbahUkuran { lebar: u32, tinggi: u32 },
}

pub trait PenggerakLayar {
    type Kesalahan;
    fn ukuran(&self) -> UkuranLayar;
    fn gambar(&mut self, perintah: &[PerintahGambar]) -> Result<(), Self::Kesalahan>;
    fn bersihkan(&mut self) -> Result<(), Self::Kesalahan>;
}

pub trait PenggerakMasukan {
    fn ambil_peristiwa(&mut self) -> Option<PeristiwaMasukan>;
}

pub trait PenggerakWaktu {
    fn waktu_sekarang_milidetik(&self) -> u128;
}

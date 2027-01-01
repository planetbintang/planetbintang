//! Daftar perintah gambar yang dapat diteruskan ke pelaksana layar.
use crate::tata_letak::Kotak;

#[derive(Debug, Clone, PartialEq)]
pub enum PerintahGambar {
    IsiKotak { kotak: Kotak, warna: String },
    TulisTeks { x: f32, y: f32, isi: String, ukuran: f32, warna: String },
}

/// Membuat daftar gambar teks dan blok dari struktur letak.
pub fn susun_teks(isi: &str, kotak: Kotak) -> Vec<PerintahGambar> {
    if isi.trim().is_empty() { return Vec::new(); }
    vec![PerintahGambar::TulisTeks {
        x: kotak.x + 8.0, y: kotak.y + 18.0,
        isi: isi.to_string(), ukuran: 16.0, warna: "#14243b".into()
    }]
}

/// Antarmuka pelaksana gambar; implementasi perangkat keras disediakan lapisan platform.
pub trait PelaksanaGambar {
    type Kesalahan;
    fn jalankan(&mut self, perintah: &[PerintahGambar]) -> Result<(), Self::Kesalahan>;
}

//! Pemetaan simpul dokumen menjadi pohon aksesibilitas sederhana.
use crate::dom::{JenisSimpul, Simpul};
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SimpulAkses { pub peran: String, pub nama: String, pub anak: Vec<SimpulAkses> }
pub fn bangun(pohon: &Simpul) -> SimpulAkses {
    match &pohon.jenis {
        JenisSimpul::Dokumen => SimpulAkses { peran: "dokumen".into(), nama: String::new(), anak: pohon.anak.iter().map(bangun).collect() },
        JenisSimpul::Teks(teks) => SimpulAkses { peran: "teks".into(), nama: teks.trim().into(), anak: Vec::new() },
        JenisSimpul::Elemen(tag) => {
            let peran = match tag.as_str() { "main" => "utama", "nav" => "navigasi", "button" => "tombol", "a" => "tautan", "h1"|"h2"|"h3" => "judul", "img" => "gambar", _ => "kelompok" };
            SimpulAkses { peran: peran.into(), nama: String::new(), anak: pohon.anak.iter().map(bangun).collect() }
        }
    }
}

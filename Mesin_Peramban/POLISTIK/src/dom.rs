//! Pohon dokumen sederhana untuk hasil penguraian HTML.
use crate::html::TokenHtml;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum JenisSimpul { Dokumen, Elemen(String), Teks(String) }

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Simpul {
    pub jenis: JenisSimpul,
    pub anak: Vec<Simpul>,
}

impl Simpul {
    pub fn baru(jenis: JenisSimpul) -> Self { Self { jenis, anak: Vec::new() } }
    pub fn tambah(&mut self, anak: Simpul) { self.anak.push(anak); }
    pub fn jumlah_simpul(&self) -> usize { 1 + self.anak.iter().map(Self::jumlah_simpul).sum::<usize>() }
}

/// Membentuk pohon elemen dasar. Aturan penutupan otomatis HTML belum lengkap.
pub fn bangun(token: &[TokenHtml]) -> Simpul {
    let mut akar = Simpul::baru(JenisSimpul::Dokumen);
    let mut tumpukan: Vec<Vec<usize>> = Vec::new();
    for butir in token {
        match butir {
            TokenHtml::Awal(nama) => {
                let simpul = Simpul::baru(JenisSimpul::Elemen(nama.clone()));
                let tujuan = cari_mut(&mut akar, &tumpukan);
                tujuan.anak.push(simpul);
                if !matches!(nama.as_str(), "area"|"base"|"br"|"col"|"embed"|"hr"|"img"|"input"|"link"|"meta"|"param"|"source"|"track"|"wbr") {
                    let mut jalur = tumpukan.last().cloned().unwrap_or_default();
                    jalur.push(tujuan.anak.len() - 1);
                    tumpukan.push(jalur);
                }
            }
            TokenHtml::Akhir(nama) => {
                if let Some(posisi) = tumpukan.iter().rposition(|jalur| {
                    cari(&akar, jalur).map(|s| matches!(&s.jenis, JenisSimpul::Elemen(n) if n == nama)).unwrap_or(false)
                }) { tumpukan.truncate(posisi); }
            }
            TokenHtml::Teks(teks) if !teks.is_empty() => cari_mut(&mut akar, &tumpukan).anak.push(Simpul::baru(JenisSimpul::Teks(teks.clone()))),
            _ => {}
        }
    }
    akar
}

fn cari<'a>(akar: &'a Simpul, jalur: &[usize]) -> Option<&'a Simpul> {
    let mut kini = akar;
    for indeks in jalur { kini = kini.anak.get(*indeks)?; }
    Some(kini)
}
fn cari_mut<'a>(akar: &'a mut Simpul, jalur: &[usize]) -> &'a mut Simpul {
    let mut kini = akar;
    for indeks in jalur { kini = &mut kini.anak[*indeks]; }
    kini
}

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test] fn membentuk_pohon() {
        let token = crate::html::uraikan("<main><p>Isi</p></main>");
        let pohon = bangun(&token);
        assert_eq!(pohon.jumlah_simpul(), 4);
    }
}

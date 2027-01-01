//! Tata letak blok dasar berbasis ukuran yang diberikan pemanggil.
use crate::dom::{JenisSimpul, Simpul};

#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Kotak { pub x: f32, pub y: f32, pub lebar: f32, pub tinggi: f32 }
#[derive(Debug, Clone, PartialEq)]
pub struct LetakSimpul { pub jalur: Vec<usize>, pub kotak: Kotak }

/// Menghitung aliran blok vertikal sederhana; belum menerapkan seluruh CSS.
pub fn hitung(akar: &Simpul, lebar_layar: f32, tinggi_baris: f32) -> Vec<LetakSimpul> {
    let mut hasil = Vec::new();
    let mut y = 0.0;
    let lebar = lebar_layar.max(0.0);
    susun(akar, &mut Vec::new(), &mut y, lebar, tinggi_baris.max(1.0), &mut hasil);
    hasil
}
fn susun(simpul: &Simpul, jalur: &mut Vec<usize>, y: &mut f32, lebar: f32, tinggi: f32, hasil: &mut Vec<LetakSimpul>) {
    for (indeks, anak) in simpul.anak.iter().enumerate() {
        jalur.push(indeks);
        match &anak.jenis {
            JenisSimpul::Elemen(nama) if matches!(nama.as_str(), "head"|"style"|"script"|"meta"|"link") => {}
            JenisSimpul::Elemen(_) => {
                let kotak = Kotak { x: 0.0, y: *y, lebar, tinggi };
                hasil.push(LetakSimpul { jalur: jalur.clone(), kotak });
                *y += tinggi;
                susun(anak, jalur, y, lebar, tinggi, hasil);
            }
            JenisSimpul::Teks(teks) if !teks.trim().is_empty() => {
                let baris = (teks.chars().count() as f32 / 80.0).ceil().max(1.0);
                let kotak = Kotak { x: 0.0, y: *y, lebar, tinggi: tinggi * baris };
                hasil.push(LetakSimpul { jalur: jalur.clone(), kotak });
                *y += kotak.tinggi;
            }
            _ => {}
        }
        jalur.pop();
    }
}

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test] fn menyusun_elemen_dalam_aliran() {
        let pohon = crate::dom::bangun(&crate::html::uraikan("<main><p>Isi</p></main>"));
        let hasil = hitung(&pohon, 800.0, 24.0);
        assert_eq!(hasil.len(), 3);
        assert!(hasil[1].kotak.y > hasil[0].kotak.y);
    }
}

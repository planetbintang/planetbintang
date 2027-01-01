//! Pengurai aturan CSS sederhana untuk selektor tag dan deklarasi dasar.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Deklarasi { pub nama: String, pub nilai: String }
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AturanGaya { pub selektor: String, pub deklarasi: Vec<Deklarasi> }

/// Mengurai blok aturan CSS sederhana; komentar dan selektor kompleks belum didukung.
pub fn uraikan(sumber: &str) -> Vec<AturanGaya> {
    let bersih = hapus_komentar(sumber);
    let mut hasil = Vec::new();
    for blok in bersih.split('}') {
        let Some((selektor, isi)) = blok.split_once('{') else { continue };
        let selektor = selektor.trim();
        if selektor.is_empty() { continue; }
        let deklarasi = isi.split(';').filter_map(|bagian| {
            let (nama, nilai) = bagian.split_once(':')?;
            let nama = nama.trim().to_ascii_lowercase();
            let nilai = nilai.trim().to_string();
            if nama.is_empty() || nilai.is_empty() { None } else { Some(Deklarasi { nama, nilai }) }
        }).collect::<Vec<_>>();
        if !deklarasi.is_empty() {
            for satu in selektor.split(',').map(str::trim).filter(|s| !s.is_empty()) {
                hasil.push(AturanGaya { selektor: satu.to_string(), deklarasi: deklarasi.clone() });
            }
        }
    }
    hasil
}

fn hapus_komentar(sumber: &str) -> String {
    let mut hasil = String::new();
    let mut sisa = sumber;
    while let Some(mulai) = sisa.find("/*") {
        hasil.push_str(&sisa[..mulai]);
        let setelah = &sisa[mulai + 2..];
        if let Some(akhir) = setelah.find("*/") { sisa = &setelah[akhir + 2..]; }
        else { return hasil; }
    }
    hasil.push_str(sisa);
    hasil
}

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test] fn membaca_aturan_dan_pemisahan_selektor() {
        let aturan = uraikan("p, h1 { color: blue; margin: 2px; }");
        assert_eq!(aturan.len(), 2);
        assert_eq!(aturan[0].deklarasi.len(), 2);
    }
}

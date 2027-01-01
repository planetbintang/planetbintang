//! Pengurai HTML dasar dengan pemulihan struktur sederhana.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum TokenHtml { Awal(String), Akhir(String), Teks(String), Komentar(String), Deklarasi(String) }

fn nama_sah(nama: &str) -> bool {
    !nama.is_empty() && nama.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == ':' || c == '_')
}

/// Memecah sumber HTML menjadi token; bukan pengganti penuh standar WHATWG.
pub fn uraikan(sumber: &str) -> Vec<TokenHtml> {
    let mut hasil = Vec::new();
    let mut sisa = sumber;
    while !sisa.is_empty() {
        if let Some(posisi) = sisa.find('<') {
            if posisi > 0 { hasil.push(TokenHtml::Teks(sisa[..posisi].to_string())); }
            sisa = &sisa[posisi..];
            if sisa.starts_with("<!--") {
                if let Some(akhir) = sisa.find("-->") {
                    hasil.push(TokenHtml::Komentar(sisa[4..akhir].to_string()));
                    sisa = &sisa[akhir + 3..];
                } else {
                    hasil.push(TokenHtml::Komentar(sisa[4..].to_string()));
                    break;
                }
            } else if let Some(akhir) = sisa.find('>') {
                let isi = sisa[1..akhir].trim();
                if isi.starts_with('!') || isi.starts_with('?') {
                    hasil.push(TokenHtml::Deklarasi(isi.to_string()));
                } else if let Some(nama) = isi.strip_prefix('/') {
                    let nama = nama.split_whitespace().next().unwrap_or("").to_ascii_lowercase();
                    if nama_sah(&nama) { hasil.push(TokenHtml::Akhir(nama)); }
                } else {
                    let nama = isi.split(|c: char| c.is_whitespace() || c == '/' ).next().unwrap_or("").to_ascii_lowercase();
                    if nama_sah(&nama) { hasil.push(TokenHtml::Awal(nama)); }
                    else { hasil.push(TokenHtml::Teks(sisa[..akhir + 1].to_string())); }
                }
                sisa = &sisa[akhir + 1..];
            } else {
                hasil.push(TokenHtml::Teks(sisa.to_string()));
                break;
            }
        } else {
            hasil.push(TokenHtml::Teks(sisa.to_string()));
            break;
        }
    }
    hasil
}

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test] fn mengurai_tag_dan_teks() {
        assert_eq!(uraikan("<p>Halo</p>"), vec![TokenHtml::Awal("p".into()), TokenHtml::Teks("Halo".into()), TokenHtml::Akhir("p".into())]);
    }
    #[test] fn mengenali_komentar() {
        assert_eq!(uraikan("<!-- isi -->"), vec![TokenHtml::Komentar(" isi ".into())]);
    }
}

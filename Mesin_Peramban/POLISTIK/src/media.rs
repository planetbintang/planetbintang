//! Pengenal jenis media berbasis tipe konten.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum JenisMedia { Html, Css, Javascript, Gambar, Audio, Video, Huruf, Data, TidakDikenal }
pub fn kenali(tipe: &str) -> JenisMedia {
    let nilai = tipe.split(';').next().unwrap_or("").trim().to_ascii_lowercase();
    match nilai.as_str() {
        "text/html" | "application/xhtml+xml" => JenisMedia::Html,
        "text/css" => JenisMedia::Css,
        "text/javascript" | "application/javascript" => JenisMedia::Javascript,
        v if v.starts_with("image/") => JenisMedia::Gambar,
        v if v.starts_with("audio/") => JenisMedia::Audio,
        v if v.starts_with("video/") => JenisMedia::Video,
        v if v.starts_with("font/") => JenisMedia::Huruf,
        "application/octet-stream" => JenisMedia::Data,
        _ => JenisMedia::TidakDikenal,
    }
}
#[cfg(test)]
mod pengujian {
    use super::*;
    #[test] fn mengenali_tipe_gambar() { assert_eq!(kenali("image/png"), JenisMedia::Gambar); }
}

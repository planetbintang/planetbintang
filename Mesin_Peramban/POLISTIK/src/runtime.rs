//! Pemeriksaan kesiapan subsistem mesin POLISTIK.
use crate::Kemampuan;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct LaporanKesiapan {
    pub nama: &'static str,
    pub kemampuan: Kemampuan,
    pub catatan: Vec<&'static str>,
}
pub fn periksa_kesiapan() -> LaporanKesiapan {
    LaporanKesiapan {
        nama: crate::NAMA_MESIN,
        kemampuan: Kemampuan::default(),
        catatan: vec![
            "Pengurai alamat dan kebijakan navigasi tersedia.",
            "Pengurai HTML, pohon dokumen, CSS dasar, dan tata letak blok tersedia.",
            "Daftar perintah gambar tersedia; pelaksana layar platform belum dipasang.",
            "Mesin JavaScript dan WebAssembly belum tersedia.",
            "Pelaksana DNS, TLS, dan transport jaringan belum tersedia.",
            "Pemisahan konteks belum setara dengan isolasi proses sistem operasi.",
            "Kepatuhan penuh HTML, CSS, dan standar web belum tercapai.",
        ],
    }
}

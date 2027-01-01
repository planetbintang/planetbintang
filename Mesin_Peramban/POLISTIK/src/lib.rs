//! Mesin peramban independen POLISTIK milik PlanetBintang.
//! Implementasi saat ini merupakan fondasi terbatas, bukan pengganti siap pakai.

pub mod aksesibilitas;
pub mod alamat;
pub mod cache;
pub mod css;
pub mod dns;
pub mod dom;
pub mod eksekusi;
pub mod ekstensi;
pub mod gambar;
pub mod html;
pub mod jadwal;
pub mod jaringan;
pub mod keamanan;
pub mod kebijakan;
pub mod media;
pub mod memori;
pub mod mesin;
pub mod pengaturan_izin;
pub mod penggerak;
pub mod pbki;
pub mod penyimpanan;
pub mod proses;
pub mod render;
pub mod runtime;
pub mod sesi;
pub mod skrip;
pub mod tata_letak;
pub mod tls;
pub mod webassembly;

#[cfg(target_arch = "wasm32")]
pub mod antarmuka_wasm;

pub use alamat::{Alamat, Skema};
pub use kebijakan::{KeputusanNavigasi, KebijakanNavigasi};
pub use sesi::{HasilNavigasi, SesiPeramban};

pub const NAMA_MESIN: &str = "POLISTIK";
pub const VERSI_MESIN: &str = env!("CARGO_PKG_VERSION");

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Kemampuan {
    pub penguraian_alamat: bool,
    pub penguraian_html_dasar: bool,
    pub pohon_dokumen: bool,
    pub css_dasar: bool,
    pub tata_letak_blok: bool,
    pub daftar_gambar: bool,
    pub riwayat_sesi: bool,
    pub mesin_javascript: bool,
    pub mesin_webassembly: bool,
    pub pengamanan_tls: bool,
    pub isolasi_proses_os: bool,
}

impl Default for Kemampuan {
    fn default() -> Self {
        Self {
            penguraian_alamat: true,
            penguraian_html_dasar: true,
            pohon_dokumen: true,
            css_dasar: true,
            tata_letak_blok: true,
            daftar_gambar: true,
            riwayat_sesi: true,
            mesin_javascript: false,
            mesin_webassembly: false,
            pengamanan_tls: false,
            isolasi_proses_os: false,
        }
    }
}

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test]
    fn kemampuan_membedakan_fitur_aktif_dan_belum_tersedia() {
        let kemampuan = Kemampuan::default();
        assert!(kemampuan.penguraian_html_dasar);
        assert!(kemampuan.tata_letak_blok);
        assert!(kemampuan.daftar_gambar);
        assert!(!kemampuan.mesin_javascript);
        assert!(!kemampuan.mesin_webassembly);
        assert!(!kemampuan.pengamanan_tls);
        assert!(!kemampuan.isolasi_proses_os);
    }
}

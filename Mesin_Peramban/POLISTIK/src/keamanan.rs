//! Kebijakan keamanan sumber dan pembatasan konten.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct KebijakanKonten {
    pub sumber_bawaan: Vec<String>,
    pub izinkan_objek: bool,
    pub izinkan_konten_sebaris: bool,
}
impl Default for KebijakanKonten {
    fn default() -> Self {
        Self { sumber_bawaan: vec!["'self'".into()], izinkan_objek: false, izinkan_konten_sebaris: false }
    }
}
impl KebijakanKonten {
    pub fn sumber_diizinkan(&self, sumber: &str) -> bool {
        self.sumber_bawaan.iter().any(|nilai| nilai == "'self'" || nilai == sumber)
    }
    pub fn objek_diizinkan(&self) -> bool { self.izinkan_objek }
    pub fn konten_sebaris_diizinkan(&self) -> bool { self.izinkan_konten_sebaris }
}

/// Pemeriksaan ini hanya lapisan kebijakan; isolasi proses OS harus disediakan pelaksana platform.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct StatusIsolasi { pub tersedia: bool, pub keterangan: &'static str }
pub fn status_isolasi() -> StatusIsolasi {
    StatusIsolasi { tersedia: false, keterangan: "Isolasi proses sistem operasi belum diterapkan" }
}

#[cfg(test)]
mod pengujian {
    use super::*;
    #[test] fn menolak_objek_dan_konten_sebaris_bawaan() {
        let k = KebijakanKonten::default();
        assert!(!k.objek_diizinkan());
        assert!(!k.konten_sebaris_diizinkan());
    }
}

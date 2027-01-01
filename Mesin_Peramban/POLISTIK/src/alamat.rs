//! Penguraian alamat dan skema jaringan peramban.

use std::fmt;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Skema {
    Http,
    Https,
    Pb,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Alamat {
    pub skema: Skema,
    pub nama_host: String,
    pub jalur: String,
    pub port: Option<u16>,
    pub alamat_asli: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum KesalahanAlamat {
    Kosong,
    SkemaTidakDidukung,
    HostTidakSah,
    PortTidakSah,
    BentukTidakSah,
}

impl fmt::Display for KesalahanAlamat {
    fn fmt(&self, keluaran: &mut fmt::Formatter<'_>) -> fmt::Result {
        let pesan = match self {
            Self::Kosong => "Alamat tidak boleh kosong",
            Self::SkemaTidakDidukung => "Skema alamat tidak didukung",
            Self::HostTidakSah => "Nama host tidak sah",
            Self::PortTidakSah => "Nomor port tidak sah",
            Self::BentukTidakSah => "Bentuk alamat tidak sah",
        };
        write!(keluaran, "{pesan}")
    }
}

impl std::error::Error for KesalahanAlamat {}

impl Alamat {
    /// Mengurai alamat HTTP, HTTPS, atau jalur internal PB.
    pub fn uraikan(teks: &str) -> Result<Self, KesalahanAlamat> {
        let asli = teks.trim();
        if asli.is_empty() {
            return Err(KesalahanAlamat::Kosong);
        }

        let (skema, sisa) = if let Some(nilai) = asli.strip_prefix("https://") {
            (Skema::Https, nilai)
        } else if let Some(nilai) = asli.strip_prefix("http://") {
            (Skema::Http, nilai)
        } else if let Some(nilai) = asli.strip_prefix("pb://") {
            (Skema::Pb, nilai)
        } else {
            return Err(KesalahanAlamat::SkemaTidakDidukung);
        };

        if sisa.is_empty() || sisa.starts_with('/') || sisa.contains(char::is_whitespace) {
            return Err(KesalahanAlamat::BentukTidakSah);
        }

        let batas_host = sisa.find(|karakter| karakter == '/' || karakter == '?' || karakter == '#').unwrap_or(sisa.len());
        let bagian_host = &sisa[..batas_host];
        let jalur = if batas_host == sisa.len() {
            "/".to_string()
        } else {
            sisa[batas_host..].to_string()
        };

        if bagian_host.is_empty() || bagian_host.contains('@') {
            return Err(KesalahanAlamat::HostTidakSah);
        }

        let (nama_host, port) = match bagian_host.rsplit_once(':') {
            Some((host, angka)) if !host.contains(']') => {
                let nomor = angka.parse::<u16>().map_err(|_| KesalahanAlamat::PortTidakSah)?;
                if nomor == 0 {
                    return Err(KesalahanAlamat::PortTidakSah);
                }
                (host.to_string(), Some(nomor))
            }
            _ => (bagian_host.to_string(), None),
        };

        if nama_host.is_empty() || nama_host.starts_with('.') || nama_host.ends_with('.') {
            return Err(KesalahanAlamat::HostTidakSah);
        }

        Ok(Self {
            skema,
            nama_host,
            jalur,
            port,
            alamat_asli: asli.to_string(),
        })
    }

    pub fn aman_dikirim_melalui_jaringan(&self) -> bool {
        matches!(self.skema, Skema::Https)
    }

    pub fn alamat_internal(&self) -> bool {
        matches!(self.skema, Skema::Pb)
    }
}

#[cfg(test)]
mod pengujian {
    use super::*;

    #[test]
    fn mengurai_alamat_https() {
        let alamat = Alamat::uraikan("https://planetbintang.com/beranda").unwrap();
        assert_eq!(alamat.nama_host, "planetbintang.com");
        assert_eq!(alamat.jalur, "/beranda");
        assert!(alamat.aman_dikirim_melalui_jaringan());
    }

    #[test]
    fn mengenali_alamat_internal() {
        let alamat = Alamat::uraikan("pb://beranda").unwrap();
        assert!(alamat.alamat_internal());
    }

    #[test]
    fn menolak_skema_asing() {
        assert_eq!(
            Alamat::uraikan("data:text/plain,isi"),
            Err(KesalahanAlamat::SkemaTidakDidukung)
        );
    }
}

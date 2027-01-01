//! Mesin pelaksana bahasa PBKI yang berjalan secara asli tanpa mesin JavaScript.
//! Ruang lingkup awal: susunan situs, nilai, variabel, teks keluaran, dan penanda selesai.

use std::collections::BTreeMap;

#[derive(Debug, Clone, PartialEq)]
/// Nilai yang dikenali oleh pelaksana PBKI asli.
/// Nilai ini menjadi dasar pemeriksaan dan pengolahan ungkapan.
/// Bentuk nilai dijaga agar tidak bergantung pada mesin skrip halaman.
pub enum Nilai {
    Teks(String),
    Angka(f64),
    Nalar(bool),
}

#[derive(Debug, Clone, PartialEq)]
pub struct Keluaran {
    pub daftar_teks: Vec<String>,
    pub jumlah_baris: usize,
    pub jumlah_nilai: usize,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Kesalahan {
    pub baris: usize,
    pub pesan: String,
}

impl Kesalahan {
    fn baru(baris: usize, pesan: &str) -> Self {
        Self { baris, pesan: pesan.to_string() }
    }
}

fn nilai_dari(teks: &str, nilai: &BTreeMap<String, Nilai>, baris: usize) -> Result<Nilai, Kesalahan> {
    let sumber = teks.trim();
    if sumber.starts_with('"') && sumber.ends_with('"') && sumber.len() >= 2 {
        let isi = &sumber[1..sumber.len() - 1];
        let hasil = isi.replace("\\n", "\n").replace("\\t", "\t").replace("\\\"", "\"").replace("\\\\", "\\");
        return Ok(Nilai::Teks(hasil));
    }
    if sumber == "benar" { return Ok(Nilai::Nalar(true)); }
    if sumber == "salah" { return Ok(Nilai::Nalar(false)); }
    if let Ok(angka) = sumber.parse::<f64>() { return Ok(Nilai::Angka(angka)); }
    if let Some((kiri, kanan)) = sumber.split_once(" + ") {
        let a = nilai_dari(kiri, nilai, baris)?;
        let b = nilai_dari(kanan, nilai, baris)?;
        return match (a, b) {
            (Nilai::Teks(x), Nilai::Teks(y)) => Ok(Nilai::Teks(x + &y)),
            (Nilai::Teks(x), y) => Ok(Nilai::Teks(x + &tampil_nilai(&y))),
            (x, Nilai::Teks(y)) => Ok(Nilai::Teks(tampil_nilai(&x) + &y)),
            (Nilai::Angka(x), Nilai::Angka(y)) => Ok(Nilai::Angka(x + y)),
            _ => Err(Kesalahan::baru(baris, "Penjumlahan nilai tidak sejenis.")),
        };
    }
    nilai.get(sumber).cloned().ok_or_else(|| Kesalahan::baru(baris, "Nama nilai belum ditetapkan."))
}

fn tampil_nilai(nilai: &Nilai) -> String {
    match nilai {
        Nilai::Teks(teks) => teks.clone(),
        Nilai::Angka(angka) => angka.to_string(),
        Nilai::Nalar(benar) => if *benar { "benar".to_string() } else { "salah".to_string() },
    }
}

/// Menjalankan naskah PBKI melalui pelaksana asli Rust.
pub fn jalankan(sumber: &str) -> Result<Keluaran, Kesalahan> {
    let baris: Vec<&str> = sumber.lines().collect();
    let ada_situs = baris.iter().any(|x| x.trim().starts_with("situs \"") && x.trim().ends_with('{'));
    let ada_judul = baris.iter().any(|x| x.trim().starts_with("judul: \"") && x.trim().ends_with(';'));
    let ada_bahasa = baris.iter().any(|x| x.trim() == "bahasa: \"Indonesia\";");
    let ada_mulai = baris.iter().any(|x| x.trim() == "fungsi mulai() {");
    if !ada_situs || !ada_judul || !ada_bahasa || !ada_mulai {
        return Err(Kesalahan::baru(1, "Kerangka situs, judul, bahasa, atau fungsi mulai belum lengkap."));
    }

    let mut nilai = BTreeMap::new();
    let mut daftar_teks = Vec::new();
    let mut di_dalam_fungsi = false;
    let mut selesai = false;

    for (nomor, asal) in baris.iter().enumerate() {
        let isi = asal.trim();
        if isi.is_empty() || isi.starts_with("//") { continue; }
        if isi == "fungsi mulai() {" { di_dalam_fungsi = true; continue; }
        if !di_dalam_fungsi {
            if isi == "}" || isi.starts_with("situs \"") || isi.starts_with("judul:") || isi.starts_with("bahasa:") { continue; }
            continue;
        }
        if isi == "}" { di_dalam_fungsi = false; selesai = true; break; }
        if isi == "kembali;" { selesai = true; break; }

        if let Some(sisa) = isi.strip_prefix("variabel ").or_else(|| isi.strip_prefix("tetap ")) {
            let Some((nama, ungkapan)) = sisa.trim_end_matches(';').split_once('=') else {
                return Err(Kesalahan::baru(nomor + 1, "Penetapan nilai harus memakai tanda sama dengan."));
            };
            let nama = nama.trim();
            if nama.is_empty() || !nama.chars().all(|c| c.is_ascii_alphanumeric() || c == '_') {
                return Err(Kesalahan::baru(nomor + 1, "Nama nilai tidak sah."));
            }
            if nilai.contains_key(nama) { return Err(Kesalahan::baru(nomor + 1, "Nama nilai telah digunakan.")); }
            let hasil = nilai_dari(ungkapan, &nilai, nomor + 1)?;
            nilai.insert(nama.to_string(), hasil);
            continue;
        }

        if let Some(sisa) = isi.strip_prefix("tampilkan(").and_then(|x| x.strip_suffix(");")) {
            let hasil = nilai_dari(sisa, &nilai, nomor + 1)?;
            daftar_teks.push(tampil_nilai(&hasil));
            continue;
        }

        return Err(Kesalahan::baru(nomor + 1, "Perintah belum didukung oleh pelaksana asli PBKI."));
    }

    if !selesai { return Err(Kesalahan::baru(baris.len(), "Fungsi mulai belum ditutup.")); }
    if daftar_teks.is_empty() { return Err(Kesalahan::baru(baris.len(), "Naskah tidak menghasilkan keluaran.")); }
    Ok(Keluaran { daftar_teks, jumlah_baris: baris.len(), jumlah_nilai: nilai.len() })
}

#[cfg(test)]
mod pengujian {
    use super::*;

    #[test]
    fn menjalankan_naskah_bahasa_indonesia() {
        let sumber = r#"situs "Uji PBKI" {
  judul: "Uji Mesin";
  bahasa: "Indonesia";
  fungsi mulai() {
    variabel nama = "PlanetBintang";
    variabel sambutan = "Halo " + nama;
    tampilkan(sambutan);
    tampilkan(42);
    tampilkan(benar);
  }
}"#;
        let hasil = jalankan(sumber).unwrap();
        assert_eq!(hasil.daftar_teks, vec!["Halo PlanetBintang", "42", "benar"]);
        assert_eq!(hasil.jumlah_nilai, 2);
    }

    #[test]
    fn menolak_nama_nilai_yang_tidak_dikenal() {
        let sumber = "situs \"Uji\" {\njudul: \"Uji\";\nbahasa: \"Indonesia\";\nfungsi mulai() {\ntampilkan(tidak_ada);\n}\n}";
        assert!(jalankan(sumber).is_err());
    }
}

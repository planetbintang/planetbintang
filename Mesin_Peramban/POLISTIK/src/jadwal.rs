//! Penjadwalan tugas sederhana berbasis antrean.
use std::collections::VecDeque;
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Tugas { pub nomor: u64, pub nama: String }
#[derive(Debug, Default)]
pub struct AntreanTugas { antrean: VecDeque<Tugas>, berikutnya: u64 }
impl AntreanTugas {
    pub fn masukkan(&mut self, nama: impl Into<String>) -> u64 {
        self.berikutnya += 1;
        self.antrean.push_back(Tugas { nomor: self.berikutnya, nama: nama.into() });
        self.berikutnya
    }
    pub fn ambil(&mut self) -> Option<Tugas> { self.antrean.pop_front() }
    pub fn jumlah(&self) -> usize { self.antrean.len() }
}

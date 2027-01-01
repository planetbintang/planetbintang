//! Antarmuka penghubung POLISTIK untuk pemanggilan dari ruang peramban.

use crate::alamat::Alamat;
use crate::kebijakan::{KeputusanNavigasi, KebijakanNavigasi};

/// Batas masukan alamat yang diterima melalui ruang ingatan bersama.
const BATAS_PENAMPUNG: usize = 4096;

/// Penampung tetap untuk pertukaran alamat antara Rust dan antarmuka.
static mut PENAMPUNG: [u8; BATAS_PENAMPUNG] = [0; BATAS_PENAMPUNG];

/// Mengembalikan penanda versi antarmuka POLISTIK.
#[no_mangle]
pub extern "C" fn polistik_versi() -> u32 {
    1
}

/// Mengembalikan alamat awal penampung masukan.
#[no_mangle]
pub extern "C" fn polistik_penampung() -> *mut u8 {
    core::ptr::addr_of_mut!(PENAMPUNG) as *mut u8
}

/// Mengembalikan ukuran maksimum alamat yang dapat diperiksa.
#[no_mangle]
pub extern "C" fn polistik_ukuran_penampung() -> usize {
    BATAS_PENAMPUNG
}

/// Memeriksa alamat melalui pengurai dan kebijakan asli POLISTIK.
///
/// Hasil:
///  1 = alamat diizinkan
///  0 = alamat ditolak oleh kebijakan
/// -1 = ukuran alamat kosong atau melampaui batas
/// -2 = isi bukan teks UTF-8 yang sah
/// -3 = bentuk alamat tidak sah
#[no_mangle]
pub extern "C" fn polistik_periksa(panjang: usize) -> i32 {
    if panjang == 0 || panjang > BATAS_PENAMPUNG {
        return -1;
    }

    let isi = unsafe {
        core::slice::from_raw_parts(polistik_penampung(), panjang)
    };

    let teks = match core::str::from_utf8(isi) {
        Ok(nilai) => nilai,
        Err(_) => return -2,
    };

    let alamat = match Alamat::uraikan(teks) {
        Ok(nilai) => nilai,
        Err(_) => return -3,
    };

    match KebijakanNavigasi::default().periksa(&alamat) {
        KeputusanNavigasi::Izinkan => 1,
        KeputusanNavigasi::Tolak(_) => 0,
    }
}

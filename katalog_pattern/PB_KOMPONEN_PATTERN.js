"use strict";
const daftarPola = [
 { nama: "Garis sejajar", kelas: "garisSejajar", jenis: "garis" },
 { nama: "Garis silang", kelas: "garisSilang", jenis: "garis" },
 { nama: "Kisi kotak", kelas: "kisiKotak", jenis: "kisi" },
 { nama: "Titik teratur", kelas: "titikTeratur", jenis: "titik" },
 { nama: "Lingkaran", kelas: "lingkaran", jenis: "geometri" },
 { nama: "Segitiga", kelas: "segitiga", jenis: "geometri" },
 { nama: "Persegi", kelas: "persegi", jenis: "geometri" },
 { nama: "Belah ketupat", kelas: "belahKetupat", jenis: "geometri" },
 { nama: "Gelombang", kelas: "gelombang", jenis: "lengkung" },
 { nama: "Simbol inti", kelas: "simbolInti", jenis: "simbol" }
];
const ambil = (id) => document.getElementById(id);
const daftar = ambil("daftarPola");
const kanvas = ambil("kanvasPola");
const pesan = ambil("pesanPola");
const status = ambil("statusPola");
let polaAktif = null;
let warnaAktif = "#73e0bd";
let ukuranAktif = "20";
function buatKartu(pola) {
 const kartu = document.createElement("article");
 kartu.className = "kartuPola";
 kartu.dataset.nama = pola.nama.toLocaleLowerCase("id");
 kartu.dataset.jenis = pola.jenis;
 const contoh = document.createElement("div");
 contoh.className = "contohPola " + pola.kelas;
 if (pola.kelas === "simbolInti") contoh.textContent = "√";
 const judul = document.createElement("h3");
 judul.textContent = pola.nama;
 const uraian = document.createElement("p");
 uraian.textContent = "Jenis komponen: " + pola.jenis;
 const pilih = document.createElement("button");
 pilih.type = "button";
 pilih.className = "tombol";
 pilih.textContent = "Gunakan pola";
 pilih.addEventListener("click", () => pilihPola(pola));
 kartu.append(contoh, judul, uraian, pilih);
 return kartu;
}
function isiKatalog() {
 daftar.replaceChildren(...daftarPola.map(buatKartu));
 status.textContent = daftarPola.length + " komponen pola tersedia";
}
function pilihPola(pola) {
 polaAktif = pola;
 kanvas.className = "kanvasPola aktif " + pola.kelas;
 kanvas.style.setProperty("--pola", warnaAktif);
 kanvas.style.setProperty("--jarak", ukuranAktif + "px");
 kanvas.replaceChildren();
 if (pola.kelas === "simbolInti") {
  const simbol = document.createElement("span");
  simbol.className = "simbol";
  simbol.textContent = "√";
  kanvas.append(simbol);
 }
 pesan.textContent = "Pola aktif: " + pola.nama;
 status.textContent = "Komponen " + pola.nama + " dipilih";
}
function cariPola(nilai) {
 const kata = nilai.trim().toLocaleLowerCase("id");
 daftar.querySelectorAll(".kartuPola").forEach(kartu => {
  kartu.hidden = !kartu.dataset.nama.includes(kata) &&
   !kartu.dataset.jenis.includes(kata);
 });
}
function ubahWarna(nilai) {
 warnaAktif = nilai;
 kanvas.style.setProperty("--pola", warnaAktif);
 if (polaAktif) pesan.textContent = "Warna pola diperbarui.";
}
function ubahUkuran(nilai) {
 ukuranAktif = nilai;
 kanvas.style.setProperty("--jarak", ukuranAktif + "px");
 if (polaAktif) pesan.textContent = "Ukuran pola diperbarui.";
}
function aturUlang() {
 polaAktif = null;
 warnaAktif = "#73e0bd";
 ukuranAktif = "20";
 ambil("warnaPola").value = warnaAktif;
 ambil("ukuranPola").value = ukuranAktif;
 kanvas.className = "kanvasPola";
 kanvas.style.removeProperty("--pola");
 kanvas.style.removeProperty("--jarak");
 kanvas.textContent = "Pilih salah satu komponen pola di atas.";
 pesan.textContent = "Pengaturan dikembalikan ke nilai awal.";
 status.textContent = "Katalog komponen siap";
}
function pasangPeristiwa() {
 ambil("cariPola").addEventListener("input", peristiwa => cariPola(peristiwa.target.value));
 ambil("warnaPola").addEventListener("input", peristiwa => ubahWarna(peristiwa.target.value));
 ambil("ukuranPola").addEventListener("change", peristiwa => ubahUkuran(peristiwa.target.value));
 ambil("aturUlang").addEventListener("click", aturUlang);
}
function mulaiKatalog() {
 isiKatalog();
 pasangPeristiwa();
}
if (document.readyState === "loading") {
 document.addEventListener("DOMContentLoaded", mulaiKatalog, { once: true });
} else {
 mulaiKatalog();
}

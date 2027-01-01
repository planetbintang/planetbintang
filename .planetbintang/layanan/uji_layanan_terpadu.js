/* Pengujian menyeluruh mesin layanan PlanetBintang. */
(function (akar) {
  "use strict";
  async function jalankan() {
    const mesin = akar.PB && akar.PB.layananTerpadu;
    if (!mesin) throw new Error("Mesin layanan terpadu belum dimuat.");
    const hasil = [];
    const uji = async (nama, fungsi) => {
      try { await fungsi(); hasil.push({ nama, status: "LULUS" }); }
      catch (galat) { hasil.push({ nama, status: "GAGAL", pesan: String(galat.message || galat) }); }
    };
    const sama = (a, b) => { if (!Object.is(a, b)) throw new Error("Nilai tidak sesuai: " + String(a) + " !== " + String(b)); };
    const tolak = async fungsi => { let ditolak = false; try { await fungsi(); } catch (_) { ditolak = true; } if (!ditolak) throw new Error("Masukan tidak sah diterima."); };
    const semua = mesin.daftarLayanan();
    await uji("identitas mesin", () => sama(mesin.nama, "MESIN_LAYANAN_TERPADU"));
    await uji("versi mesin", () => sama(mesin.versi, "1.0.0"));
    await uji("jumlah layanan", () => sama(semua.length, 124));
    await uji("identitas layanan unik", () => sama(new Set(semua.map(x => x.id)).size, semua.length));
    await uji("seluruh layanan memiliki lapisan", () => { if (semua.some(x => !x.lapisan)) throw new Error("Lapisan layanan kosong."); });
    await uji("seluruh layanan memiliki tindakan", () => { if (semua.some(x => !x.tindakan.length)) throw new Error("Tindakan layanan kosong."); });
    await uji("seluruh layanan terdaftar di registri", () => {
      const registri = akar.PB.registriSistem;
      if (!registri) throw new Error("Registri sistem tidak tersedia.");
      const hilang = semua.filter(x => !registri.ambil(x.id));
      if (hilang.length) throw new Error("Layanan belum masuk registri: " + hilang.map(x => x.id).join(", "));
    });
    await uji("ringkasan layanan", () => sama(mesin.ringkasan().jumlahLayanan, 124));
    await uji("pemeriksaan kesehatan", () => sama(mesin.kesehatan().sehat, true));
    await uji("aritmetika penjumlahan", () => sama(mesin.hitungAritmetika(17, 25, "tambah").hasil, 42));
    await uji("aritmetika pengurangan", () => sama(mesin.hitungAritmetika(50, 8, "kurang").hasil, 42));
    await uji("aritmetika perkalian", () => sama(mesin.hitungAritmetika(6, 7, "kali").hasil, 42));
    await uji("aritmetika pembagian", () => sama(mesin.hitungAritmetika(84, 2, "bagi").hasil, 42));
    await uji("pembagian nol ditolak", () => tolak(() => mesin.hitungAritmetika(1, 0, "bagi")));
    await uji("operasi tidak dikenal ditolak", () => tolak(() => mesin.hitungAritmetika(1, 2, "akar")));
    await uji("konversi biner", () => sama(mesin.hitungBiner(42).biner, "101010"));
    await uji("konversi heksadesimal", () => sama(mesin.hitungBiner(42).heksadesimal, "2A"));
    await uji("nilai biner tidak sah ditolak", () => tolak(() => mesin.hitungBiner(1.5)));
    await uji("layanan tidak dikenal ditolak", () => tolak(() => mesin.jalankan({ layanan: "tidak_ada", tindakan: "baca", peran: "ADMINISTRATOR" })));
    await uji("izin pengunjung dibatasi", () => tolak(() => mesin.jalankan({ layanan: "identitas", tindakan: "daftar", peran: "PENGUNJUNG", muatan: { kunci: "uji", nama: "Uji" } })));
    await uji("pencatatan audit tersedia", () => { if (!mesin.audit({ batas: 10 }).length) throw new Error("Audit kosong."); });
    await uji("kontrak ekspor", () => sama(mesin.eksporKontrak().layanan.length, 124));
    await uji("peristiwa dapat didengarkan", () => {
      let diterima = false;
      const berhenti = mesin.dengarkan("PB.UJI.LAYANAN", () => { diterima = true; });
      mesin.terbitkan("PB.UJI.LAYANAN", { aktif: true });
      berhenti();
      sama(diterima, true);
    });
    await uji("operasi data melalui layanan", async () => {
      const buat = await mesin.jalankan({ layanan: "identitas", tindakan: "daftar", peran: "ADMINISTRATOR", muatan: { kunci: "uji_integrasi", nama: "Pemeriksaan Integrasi", aktif: true } });
      sama(buat.hasil.tersimpan, true);
      sama(mesin.ambilData("identitas", "uji_integrasi").nama, "Pemeriksaan Integrasi");
    });
    await uji("transaksi data berhasil", () => {
      const hasilTransaksi = mesin.transaksi("identitas", tx => { tx.tulis("uji_transaksi", { nilai: 42 }); return tx.baca("uji_transaksi"); });
      sama(hasilTransaksi.nilai, 42);
    });
    await uji("transaksi gagal dipulihkan", async () => {
      await tolak(() => mesin.transaksi("identitas", tx => { tx.tulis("uji_batal", { nilai: 1 }); throw new Error("batalkan"); }));
      sama(mesin.ambilData("identitas", "uji_batal"), undefined);
    });
    const ringkasan = Object.freeze({ jumlah: hasil.length, lulus: hasil.filter(x => x.status === "LULUS").length, gagal: hasil.filter(x => x.status === "GAGAL").length, hasil });
    akar.PB.hasilUjiLayanan = ringkasan;
    if (akar.document) {
      const sasaran = akar.document.getElementById("statusSistem");
      if (sasaran) sasaran.dataset.ujiLayanan = ringkasan.gagal ? "GAGAL" : "LULUS";
    }
    return ringkasan;
  }
  if (!akar.PB) throw new Error("Protokol PB belum dimuat.");
  akar.PB.ujiLayananTerpadu = jalankan;
  if (akar.document) {
    const mulai = () => { const proses = jalankan(); akar.PB.prosesUjiLayanan = proses; proses.catch(galat => { akar.PB.kesalahanUjiLayanan = String(galat.message || galat); }); };
    if (akar.document.readyState === "loading") akar.document.addEventListener("DOMContentLoaded", mulai, { once: true });
    else mulai();
  }
})(globalThis);

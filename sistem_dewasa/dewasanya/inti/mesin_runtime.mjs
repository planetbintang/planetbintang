// Runtime proses dan layanan DEWASANYA
// Mengelola dependensi, batas proses, pembatalan tugas, dan penghentian layanan.

import { EventEmitter } from "node:events";
import { randomUUID } from "node:crypto";

export class KesalahanRuntime extends Error {
  constructor(pesan, kode = "RUNTIME_GAGAL") { super(pesan); this.name = "KesalahanRuntime"; this.kode = kode; }
}

export class MesinRuntime extends EventEmitter {
  #proses = new Map();
  #layanan = new Map();
  #berjalan = false;
  #maksimum;

  constructor({ maksimumProses = 64, pencatat = console } = {}) {
    super();
    if (!Number.isInteger(maksimumProses) || maksimumProses < 1) throw new TypeError("Batas proses tidak sah.");
    this.#maksimum = maksimumProses;
    this.pencatat = pencatat;
  }

  daftarkan(nama, pembuat, { bergantung = [] } = {}) {
    if (typeof nama !== "string" || !nama.trim()) throw new TypeError("Nama layanan wajib diisi.");
    if (this.#layanan.has(nama)) throw new KesalahanRuntime("Layanan sudah terdaftar.");
    if (typeof pembuat !== "function" || !Array.isArray(bergantung)) throw new TypeError("Definisi layanan tidak sah.");
    this.#layanan.set(nama, { pembuat, bergantung: [...new Set(bergantung)], status: "siap", nilai: null });
    return this;
  }

  async mulai() {
    if (this.#berjalan) return this.ringkasan();
    const aktif = [];
    try {
      for (const [nama, layanan] of this.#layanan) {
        for (const syarat of layanan.bergantung) {
          if (!this.#layanan.has(syarat)) throw new KesalahanRuntime("Dependensi tidak terdaftar: " + syarat, "DEPENDENSI_TIDAK_ADA");
          if (!aktif.includes(syarat)) throw new KesalahanRuntime("Urutan dependensi belum terpenuhi: " + syarat, "DEPENDENSI_BELUM_AKTIF");
        }
        layanan.nilai = await layanan.pembuat({ runtime: this });
        layanan.status = "aktif";
        aktif.push(nama);
        this.emit("layanan:aktif", { nama });
      }
      this.#berjalan = true;
      this.emit("runtime:aktif", this.ringkasan());
      return this.ringkasan();
    } catch (kesalahan) {
      await this.#hentikanLayanan(aktif.reverse());
      this.#berjalan = false;
      throw kesalahan;
    }
  }

  async jalankan(nama, tugas, { batasWaktu = 30000, metadata = {} } = {}) {
    if (!this.#berjalan) throw new KesalahanRuntime("Runtime belum aktif.", "RUNTIME_TIDAK_AKTIF");
    if (this.#proses.size >= this.#maksimum) throw new KesalahanRuntime("Kapasitas proses penuh.", "KAPASITAS_PENUH");
    if (typeof tugas !== "function" || !Number.isFinite(batasWaktu) || batasWaktu <= 0) throw new TypeError("Tugas atau batas waktu tidak sah.");
    const id = randomUUID();
    const pembatal = new AbortController();
    const catatan = { id, nama: String(nama), status: "berjalan", mulai: new Date().toISOString(), metadata: structuredClone(metadata) };
    this.#proses.set(id, { catatan, pembatal });
    this.emit("proses:mulai", structuredClone(catatan));
    let pengatur;
    try {
      const pekerjaan = Promise.resolve().then(() => tugas({
        id, runtime: this, sinyal: pembatal.signal,
        layanan: namaLayanan => this.layanan(namaLayanan)
      }));
      const batas = new Promise((_, tolak) => {
        pengatur = setTimeout(() => {
          pembatal.abort(new KesalahanRuntime("Proses melewati batas waktu.", "BATAS_WAKTU"));
          tolak(new KesalahanRuntime("Proses melewati batas waktu.", "BATAS_WAKTU"));
        }, batasWaktu);
        pengatur.unref?.();
      });
      const hasil = await Promise.race([pekerjaan, batas]);
      catatan.status = "selesai";
      catatan.selesai = new Date().toISOString();
      this.emit("proses:selesai", structuredClone(catatan));
      return hasil;
    } catch (kesalahan) {
      catatan.status = "gagal";
      catatan.kesalahan = kesalahan.message;
      catatan.selesai = new Date().toISOString();
      this.emit("proses:gagal", structuredClone(catatan));
      throw kesalahan;
    } finally {
      clearTimeout(pengatur);
      this.#proses.delete(id);
    }
  }

  layanan(nama) {
    const layanan = this.#layanan.get(nama);
    if (!layanan || layanan.status !== "aktif") throw new KesalahanRuntime("Layanan tidak aktif: " + nama, "LAYANAN_TIDAK_AKTIF");
    return layanan.nilai;
  }

  async hentikan() {
    this.#berjalan = false;
    for (const proses of this.#proses.values()) proses.pembatal.abort(new KesalahanRuntime("Runtime sedang dihentikan.", "RUNTIME_DIHENTIKAN"));
    await this.#hentikanLayanan([...this.#layanan.keys()].reverse());
    this.emit("runtime:berhenti");
    return this.ringkasan();
  }

  async #hentikanLayanan(daftar) {
    for (const nama of daftar) {
      const layanan = this.#layanan.get(nama);
      if (!layanan || layanan.status !== "aktif") continue;
      try {
        if (typeof layanan.nilai?.tutup === "function") await layanan.nilai.tutup();
        layanan.status = "siap";
        layanan.nilai = null;
        this.emit("layanan:berhenti", { nama });
      } catch (kesalahan) {
        this.pencatat.error?.("Gagal menghentikan " + nama, kesalahan);
      }
    }
  }

  ringkasan() {
    return {
      berjalan: this.#berjalan, kapasitas: this.#maksimum, prosesAktif: this.#proses.size,
      proses: [...this.#proses.values()].map(x => ({ ...x.catatan })),
      layanan: [...this.#layanan].map(([nama, layanan]) => ({ nama, status: layanan.status, bergantung: [...layanan.bergantung] }))
    };
  }
}

export function buatRuntime(pilihan) { return new MesinRuntime(pilihan); }

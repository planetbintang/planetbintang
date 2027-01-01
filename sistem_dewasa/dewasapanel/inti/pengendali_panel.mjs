// Pengendali administrasi DEWASAPANEL
// Semua tindakan melewati autentikasi, pemeriksaan peran, validasi, dan jejak audit.

export class KesalahanPanel extends Error {
  constructor(pesan, status = 400, kode = "PANEL_GAGAL") {
    super(pesan);
    this.name = "KesalahanPanel";
    this.statusCode = status;
    this.kode = kode;
  }
}

export class PengendaliPanel {
  #operasi = new Map();
  #autentikasi;
  #audit;

  constructor({ autentikasi, audit = async () => {} } = {}) {
    if (typeof autentikasi !== "function") throw new TypeError("Pemeriksa identitas wajib disediakan.");
    if (typeof audit !== "function") throw new TypeError("Pencatat audit harus berupa fungsi.");
    this.#autentikasi = autentikasi;
    this.#audit = audit;
  }

  daftarkan(nama, pelaksana, { peran = ["administrator"], merusak = false, validasi = () => true } = {}) {
    if (typeof nama !== "string" || !/^[a-z][a-z0-9_]*$/.test(nama)) throw new TypeError("Nama operasi tidak sah.");
    if (this.#operasi.has(nama)) throw new KesalahanPanel("Operasi sudah terdaftar.", 409);
    if (typeof pelaksana !== "function" || typeof validasi !== "function" || !Array.isArray(peran)) throw new TypeError("Konfigurasi operasi tidak sah.");
    this.#operasi.set(nama, { pelaksana, peran: [...new Set(peran)], merusak: Boolean(merusak), validasi });
    return this;
  }

  async jalankan({ permintaan, operasi, data = {}, konfirmasi = false } = {}) {
    const definisi = this.#operasi.get(operasi);
    if (!definisi) throw new KesalahanPanel("Operasi tidak dikenal.", 404, "OPERASI_TIDAK_ADA");
    const identitas = await this.#autentikasi(permintaan);
    if (!identitas || !identitas.id || !Array.isArray(identitas.peran)) throw new KesalahanPanel("Autentikasi diperlukan.", 401, "TIDAK_TEROTENTIKASI");
    if (!definisi.peran.some(peran => identitas.peran.includes(peran))) throw new KesalahanPanel("Hak akses tidak mencukupi.", 403, "AKSES_DITOLAK");
    if (definisi.merusak && konfirmasi !== true) throw new KesalahanPanel("Konfirmasi eksplisit diperlukan.", 409, "KONFIRMASI_DIPERLUKAN");
    if (definisi.validasi(data, identitas) !== true) throw new KesalahanPanel("Data operasi tidak lolos validasi.", 422, "DATA_TIDAK_VALID");
    const mulai = new Date().toISOString();
    try {
      const hasil = await definisi.pelaksana({ data: structuredClone(data), identitas, permintaan });
      await this.#audit({ operasi, pelaku: identitas.id, status: "berhasil", mulai, selesai: new Date().toISOString() });
      return { berhasil: true, operasi, hasil };
    } catch (kesalahan) {
      await this.#audit({ operasi, pelaku: identitas.id, status: "gagal", mulai, selesai: new Date().toISOString(), kode: kesalahan.kode || "KESALAHAN_OPERASI" });
      throw kesalahan;
    }
  }

  daftarOperasi() {
    return [...this.#operasi].map(([nama, definisi]) => ({
      nama, peran: [...definisi.peran], memerlukanKonfirmasi: definisi.merusak
    }));
  }
}

export function buatPengendaliPanel(pilihan) { return new PengendaliPanel(pilihan); }

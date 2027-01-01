// Mesin situs HTTP DEWASAWEB
// Menyediakan perutean aman, lapisan perantara, batas badan, dan penanganan galat.

import { createServer } from "node:http";
import { URL } from "node:url";

export class MesinSitus {
  #rute = [];
  #lapisan = [];
  #server = null;
  #batasBadan;

  constructor({ batasBadan = 1024 * 1024, nama = "DEWASAWEB" } = {}) {
    if (!Number.isSafeInteger(batasBadan) || batasBadan < 1) throw new TypeError("Batas badan tidak sah.");
    this.#batasBadan = batasBadan;
    this.nama = String(nama);
  }

  gunakan(lapisan) {
    if (typeof lapisan !== "function") throw new TypeError("Lapisan harus berupa fungsi.");
    this.#lapisan.push(lapisan);
    return this;
  }

  rute(metode, pola, penangan) {
    if (typeof penangan !== "function") throw new TypeError("Penangan rute harus berupa fungsi.");
    const kata = String(metode).toUpperCase();
    const jalur = String(pola).split("/").filter(Boolean);
    if (!/^[A-Z]+$/.test(kata) || jalur.some(x => !x || (x.startsWith(":") && !/^:[A-Za-z_][A-Za-z0-9_]*$/.test(x)))) {
      throw new TypeError("Metode atau pola rute tidak sah.");
    }
    if (this.#rute.some(x => x.metode === kata && x.pola === pola)) throw new Error("Rute sudah terdaftar.");
    this.#rute.push({ metode: kata, pola: String(pola), jalur, penangan });
    return this;
  }

  get(pola, fn) { return this.rute("GET", pola, fn); }
  post(pola, fn) { return this.rute("POST", pola, fn); }
  put(pola, fn) { return this.rute("PUT", pola, fn); }
  delete(pola, fn) { return this.rute("DELETE", pola, fn); }

  async tangani(permintaan, tanggapan) {
    try {
      const url = new URL(permintaan.url || "/", "http://localhost");
      const metode = String(permintaan.method || "GET").toUpperCase();
      const rute = this.#cariRute(metode, url.pathname);
      if (!rute) return this.#kirim(tanggapan, 404, { kesalahan: "Rute tidak ditemukan." });
      const konteks = {
        permintaan, tanggapan, url, parameter: rute.parameter,
        kueri: Object.fromEntries(url.searchParams), badan: null,
        status: 200, hasil: null
      };
      if (["POST", "PUT", "PATCH"].includes(metode)) konteks.badan = await this.#bacaBadan(permintaan);
      const rantai = [...this.#lapisan, rute.penangan];
      let indeks = -1;
      const lanjut = async () => {
        indeks++;
        if (indeks >= rantai.length) return;
        return rantai[indeks](konteks, lanjut);
      };
      await lanjut();
      if (!tanggapan.writableEnded) this.#kirim(tanggapan, konteks.status, konteks.hasil ?? { berhasil: true });
    } catch (kesalahan) {
      const status = Number.isInteger(kesalahan.statusCode) && kesalahan.statusCode >= 400 && kesalahan.statusCode < 600 ? kesalahan.statusCode : 500;
      if (!tanggapan.headersSent) this.#kirim(tanggapan, status, { kesalahan: status === 500 ? "Terjadi kesalahan internal." : kesalahan.message });
      else tanggapan.destroy(kesalahan);
    }
  }

  dengarkan({ alamat = "127.0.0.1", port = 3000 } = {}) {
    if (this.#server) throw new Error("Mesin situs sudah berjalan.");
    const server = createServer((req, res) => void this.tangani(req, res));
    this.#server = server;
    return new Promise((selesai, gagal) => {
      const gagalMulai = e => { this.#server = null; gagal(e); };
      server.once("error", gagalMulai);
      server.listen(port, alamat, () => {
        server.off("error", gagalMulai);
        selesai(server.address());
      });
    });
  }

  tutup() {
    if (!this.#server) return Promise.resolve();
    const server = this.#server;
    this.#server = null;
    return new Promise((selesai, gagal) => server.close(e => e ? gagal(e) : selesai()));
  }

  #cariRute(metode, path) {
    let bagian;
    try { bagian = path.split("/").filter(Boolean).map(decodeURIComponent); }
    catch { const e = new Error("Jalur permintaan memiliki pengodean yang tidak sah."); e.statusCode = 400; throw e; }
    for (const rute of this.#rute) {
      if (rute.metode !== metode || rute.jalur.length !== bagian.length) continue;
      const parameter = {};
      let cocok = true;
      for (let i = 0; i < bagian.length; i++) {
        const pola = rute.jalur[i];
        if (pola.startsWith(":")) parameter[pola.slice(1)] = bagian[i];
        else if (pola !== bagian[i]) { cocok = false; break; }
      }
      if (cocok) return { ...rute, parameter };
    }
    return null;
  }

  async #bacaBadan(permintaan) {
    let ukuran = 0;
    const bagian = [];
    for await (const potongan of permintaan) {
      ukuran += potongan.length;
      if (ukuran > this.#batasBadan) { const e = new Error("Badan permintaan terlalu besar."); e.statusCode = 413; throw e; }
      bagian.push(potongan);
    }
    if (!ukuran) return null;
    const teks = Buffer.concat(bagian).toString("utf8");
    const jenis = String(permintaan.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
    if (jenis === "application/json") {
      try { return JSON.parse(teks); }
      catch { const e = new Error("Format JSON tidak sah."); e.statusCode = 400; throw e; }
    }
    return teks;
  }

  #kirim(res, status, data) {
    if (res.writableEnded) return;
    const isi = Buffer.from(JSON.stringify(data));
    res.writeHead(status, {
      "content-type": "application/json; charset=utf-8",
      "content-length": isi.length,
      "x-powered-by": this.nama,
      "x-content-type-options": "nosniff"
    });
    res.end(isi);
  }
}

export function buatSitus(pilihan) { return new MesinSitus(pilihan); }

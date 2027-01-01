// Integrasi utama empat kerangka DEWASA.
// Menyatukan layanan web, runtime, data, panel, dan seluruh berkas pelaksanaan.
import { MesinSitus } from "./dewasweb/inti/mesin_situs.mjs";
import { MesinRuntime } from "./dewasanya/inti/mesin_runtime.mjs";
import { MesinKueri } from "./dewasadql/inti/mesin_kueri.mjs";
import { PengendaliPanel } from "./dewasapanel/inti/pengendali_panel.mjs";
import { MesinPelaksanaan } from "./mesin_pelaksanaan.mjs";

export class SistemDewasa {
  constructor({ autentikasi = async () => null, audit, alamat = "127.0.0.1", port = 3000, batasBadan } = {}) {
    this.data = new MesinKueri();
    this.runtime = new MesinRuntime();
    this.panel = new PengendaliPanel({ autentikasi, audit });
    this.situs = new MesinSitus({ batasBadan });
    this.pelaksanaan = new MesinPelaksanaan();
    this.alamat = alamat;
    this.port = port;
    this.status = "siap";
    this.alamatAktif = null;
    this.jumlahPelaksanaan = 0;

    this.runtime.daftarkan("dewasadql", () => this.data);
    this.runtime.daftarkan("dewasapanel", () => this.panel, { bergantung: ["dewasadql"] });
    this.runtime.daftarkan("dewasweb", () => ({
      dengarkan: () => this.situs.dengarkan({ alamat: this.alamat, port: this.port }),
      tutup: () => this.situs.tutup()
    }), { bergantung: ["dewasapanel"] });

    this.panel.daftarkan("jalankan_pelaksanaan", ({ data }) => this.pelaksanaan.jalankan(data), {
      peran: ["administrator", "operator"],
      validasi: data => Boolean(data && typeof data.kerangka === "string" && typeof data.komponen === "string" && data.data && typeof data.data === "object" && !Array.isArray(data.data))
    });

    this.situs.get("/status", async konteks => {
      konteks.hasil = {
        nama: "SISTEM DEWASA",
        status: this.status,
        runtime: this.runtime.ringkasan(),
        data: this.data.ringkasan(),
        pelaksanaan: this.pelaksanaan.ringkasan(),
        jumlahPelaksanaan: this.jumlahPelaksanaan,
        operasiPanel: this.panel.daftarOperasi()
      };
    });

    this.situs.get("/pelaksanaan", async konteks => {
      konteks.hasil = { jumlah: this.pelaksanaan.daftar().length, kerangka: this.pelaksanaan.ringkasan() };
    });

    this.situs.get("/pelaksanaan/:kerangka", async konteks => {
      const daftar = this.pelaksanaan.daftar(konteks.parameter.kerangka);
      konteks.hasil = { jumlah: daftar.length, komponen: daftar };
    });

    this.situs.post("/panel/operasi", async konteks => {
      const badan = konteks.badan;
      if (!badan || typeof badan !== "object" || Array.isArray(badan)) {
        const kesalahan = new Error("Badan operasi harus berupa objek JSON.");
        kesalahan.statusCode = 400;
        throw kesalahan;
      }
      konteks.hasil = await this.panel.jalankan({
        permintaan: konteks.permintaan,
        operasi: badan.operasi,
        data: badan.data || {},
        konfirmasi: badan.konfirmasi === true
      });
    });

    this.situs.post("/pelaksanaan/jalankan", async konteks => {
      const badan = konteks.badan;
      if (!badan || typeof badan !== "object" || Array.isArray(badan)) {
        const kesalahan = new Error("Badan pelaksanaan harus berupa objek JSON.");
        kesalahan.statusCode = 400;
        throw kesalahan;
      }
      konteks.hasil = await this.panel.jalankan({
        permintaan: konteks.permintaan,
        operasi: "jalankan_pelaksanaan",
        data: badan
      });
      this.jumlahPelaksanaan++;
    });
  }

  async mulai() {
    if (this.status === "aktif") return this.ringkasan();
    const hasilMuat = await this.pelaksanaan.muat();
    this.jumlahBerkasPelaksanaan = hasilMuat.jumlah;
    await this.runtime.mulai();
    try {
      this.alamatAktif = await this.situs.dengarkan({ alamat: this.alamat, port: this.port });
      this.status = "aktif";
      return this.ringkasan();
    } catch (kesalahan) {
      await this.runtime.hentikan();
      this.status = "gagal";
      throw kesalahan;
    }
  }

  async hentikan() {
    await this.runtime.hentikan();
    this.alamatAktif = null;
    this.status = "berhenti";
    return this.ringkasan();
  }

  ringkasan() {
    return {
      nama: "SISTEM DEWASA",
      status: this.status,
      alamat: this.alamatAktif,
      kerangka: {
        dewasweb: "terhubung",
        dewasanya: "terhubung",
        dewasapanel: "terhubung",
        dewasadql: "terhubung"
      },
      runtime: this.runtime.ringkasan(),
      tabel: this.data.ringkasan().length,
      operasiPanel: this.panel.daftarOperasi().length,
      jumlahBerkasPelaksanaan: this.jumlahBerkasPelaksanaan || 0,
      pelaksanaan: this.pelaksanaan.ringkasan()
    };
  }
}

export function buatSistemDewasa(pilihan) {
  return new SistemDewasa(pilihan);
}

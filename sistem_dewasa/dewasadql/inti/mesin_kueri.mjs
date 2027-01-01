// Mesin kueri relasional DEWASADQL
// Menyediakan skema, validasi data, perubahan atomik, dan transaksi sinkron.

export class KesalahanKueri extends Error {
  constructor(pesan, kode = "KUERI_TIDAK_VALID") { super(pesan); this.name = "KesalahanKueri"; this.kode = kode; }
}

export class MesinKueri {
  #tabel = new Map();
  #urutan = 0;

  buatTabel(nama, kolom, pilihan = {}) {
    this.#namaAman(nama);
    if (!Array.isArray(kolom) || kolom.length === 0) throw new KesalahanKueri("Daftar kolom wajib diisi.");
    const skema = kolom.map(String);
    if (skema.some(k => !/^[A-Za-z_][A-Za-z0-9_]*$/.test(k)) || new Set(skema).size !== skema.length) {
      throw new KesalahanKueri("Nama kolom tidak sah atau berulang.");
    }
    if (this.#tabel.has(nama) && !pilihan.ganti) throw new KesalahanKueri("Tabel sudah tersedia.");
    if (pilihan.kunci && !skema.includes(pilihan.kunci)) throw new KesalahanKueri("Kolom kunci tidak terdaftar.");
    this.#tabel.set(nama, { kolom: skema, baris: [], kunci: pilihan.kunci || null, versi: 1 });
    return { nama, kolom: [...skema], jumlah: 0 };
  }

  hapusTabel(nama) {
    if (!this.#tabel.delete(nama)) throw new KesalahanKueri("Tabel tidak ditemukan.", "TABEL_TIDAK_ADA");
    return true;
  }

  tambah(nama, data) {
    const tabel = this.#ambil(nama);
    const baris = this.#validasiBaris(tabel, data);
    if (tabel.kunci && tabel.baris.some(x => x[tabel.kunci] === baris[tabel.kunci])) throw new KesalahanKueri("Nilai kunci sudah digunakan.", "KUNCI_GANDA");
    baris.__urutan = ++this.#urutan;
    tabel.baris.push(baris);
    tabel.versi++;
    return this.#salin(baris);
  }

  baca(nama, pilihan = {}) {
    const tabel = this.#ambil(nama);
    const saring = this.#validasiSaring(tabel, pilihan.saring || {});
    let hasil = tabel.baris.filter(b => this.#cocok(b, saring));
    if (pilihan.urut) {
      const { kolom, arah = "naik" } = pilihan.urut;
      this.#kolomAda(tabel, kolom);
      if (!["naik", "turun"].includes(arah)) throw new KesalahanKueri("Arah pengurutan tidak sah.");
      hasil.sort((a, b) => a[kolom] === b[kolom] ? 0 : (a[kolom] > b[kolom] ? 1 : -1) * (arah === "turun" ? -1 : 1));
    }
    const mulai = Math.max(0, Math.trunc(Number(pilihan.mulai) || 0));
    const batas = pilihan.batas == null ? hasil.length : Math.max(0, Math.trunc(Number(pilihan.batas) || 0));
    return hasil.slice(mulai, mulai + batas).map(b => this.#salin(b));
  }

  ubah(nama, saring, perubahan) {
    const tabel = this.#ambil(nama);
    const kriteria = this.#validasiSaring(tabel, saring);
    if (!perubahan || typeof perubahan !== "object" || Array.isArray(perubahan)) throw new KesalahanKueri("Perubahan harus berupa objek.");
    const sasaran = tabel.baris.filter(b => this.#cocok(b, kriteria));
    const hasil = sasaran.map(baris => this.#validasiBaris(tabel, { ...baris, ...perubahan }));
    if (tabel.kunci) {
      const kunciAkhir = new Set();
      const sasaranSet = new Set(sasaran);
      for (const baris of tabel.baris) {
        const calon = sasaranSet.has(baris) ? hasil[sasaran.indexOf(baris)] : baris;
        const nilai = calon[tabel.kunci];
        if (kunciAkhir.has(nilai)) throw new KesalahanKueri("Perubahan menimbulkan kunci ganda.", "KUNCI_GANDA");
        kunciAkhir.add(nilai);
      }
    }
    sasaran.forEach((baris, indeks) => Object.assign(baris, hasil[indeks]));
    if (sasaran.length) tabel.versi++;
    return { terubah: sasaran.length, versi: tabel.versi };
  }

  hapus(nama, saring = {}) {
    const tabel = this.#ambil(nama);
    const kriteria = this.#validasiSaring(tabel, saring);
    const awal = tabel.baris.length;
    tabel.baris = tabel.baris.filter(b => !this.#cocok(b, kriteria));
    const jumlah = awal - tabel.baris.length;
    if (jumlah) tabel.versi++;
    return { terhapus: jumlah, versi: tabel.versi };
  }

  transaksi(tugas) {
    if (typeof tugas !== "function" || tugas.constructor.name === "AsyncFunction") throw new KesalahanKueri("Transaksi hanya menerima fungsi sinkron.");
    const cadangan = structuredClone([...this.#tabel.entries()]);
    const urutan = this.#urutan;
    try {
      const hasil = tugas(this);
      if (hasil && typeof hasil.then === "function") throw new KesalahanKueri("Transaksi tidak boleh mengembalikan janji asinkron.");
      return hasil;
    } catch (kesalahan) {
      this.#tabel = new Map(cadangan);
      this.#urutan = urutan;
      throw kesalahan;
    }
  }

  ringkasan() {
    return [...this.#tabel].map(([nama, tabel]) => ({ nama, kolom: [...tabel.kolom], jumlah: tabel.baris.length, versi: tabel.versi }));
  }

  #ambil(nama) {
    const tabel = this.#tabel.get(nama);
    if (!tabel) throw new KesalahanKueri("Tabel tidak ditemukan: " + nama, "TABEL_TIDAK_ADA");
    return tabel;
  }

  #namaAman(nama) {
    if (typeof nama !== "string" || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(nama)) throw new KesalahanKueri("Nama tabel tidak aman.");
  }

  #kolomAda(tabel, kolom) {
    if (!tabel.kolom.includes(kolom)) throw new KesalahanKueri("Kolom tidak ditemukan: " + kolom);
  }

  #validasiSaring(tabel, saring) {
    if (!saring || typeof saring !== "object" || Array.isArray(saring)) throw new KesalahanKueri("Penyaring harus berupa objek.");
    for (const kolom of Object.keys(saring)) this.#kolomAda(tabel, kolom);
    return saring;
  }

  #validasiBaris(tabel, data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new KesalahanKueri("Data harus berupa objek.");
    for (const kolom of Object.keys(data)) this.#kolomAda(tabel, kolom);
    const hasil = {};
    for (const kolom of tabel.kolom) hasil[kolom] = data[kolom] ?? null;
    if (tabel.kunci && hasil[tabel.kunci] == null) throw new KesalahanKueri("Kolom kunci wajib diisi.");
    return hasil;
  }

  #cocok(baris, saring) { return Object.entries(saring).every(([kolom, nilai]) => baris[kolom] === nilai); }
  #salin(baris) { const { __urutan, ...hasil } = baris; return structuredClone(hasil); }
}

export function buatMesinKueri() { return new MesinKueri(); }

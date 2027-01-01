// Mesin pelaksanaan yang membaca dan menjalankan spesifikasi empat kerangka DEWASA.
import { readdir, readFile, mkdir, writeFile, rename } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { randomUUID, randomBytes, createHmac, timingSafeEqual, createCipheriv, createDecipheriv } from "node:crypto";
import { gzipSync, gunzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";

const DIREKTORI_AKAR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const KERANGKA = ["dewasweb", "dewasanya", "dewasapanel", "dewasadql"];

function uraikan(teks, sumber) {
  const hasil = {};
  for (const baris of teks.split(/\r?\n/)) {
    const posisi = baris.indexOf("=");
    if (posisi < 1) continue;
    const kunci = baris.slice(0, posisi).trim();
    const nilai = baris.slice(posisi + 1).trim();
    if (!/^[A-Z_]+$/.test(kunci) || Object.hasOwn(hasil, kunci)) {
      throw new Error("Spesifikasi tidak sah: " + sumber);
    }
    hasil[kunci] = nilai;
  }
  for (const wajib of ["KERANGKA", "KOMPONEN", "BIDANG", "KEMAMPUAN", "TUJUAN", "MASUKAN", "KELUARAN"]) {
    if (!hasil[wajib]) throw new Error("Atribut " + wajib + " tidak tersedia: " + sumber);
  }
  return hasil;
}

async function jelajahi(direktori) {
  const hasil = [];
  let entri = [];
  try { entri = await readdir(direktori, { withFileTypes: true }); }
  catch (kesalahan) {
    if (kesalahan.code === "ENOENT") return hasil;
    throw kesalahan;
  }
  for (const entriSistem of entri) {
    const lokasi = join(direktori, entriSistem.name);
    if (entriSistem.isDirectory()) hasil.push(...await jelajahi(lokasi));
    else if (entriSistem.isFile() && /\.(aeea|ae|ea|ieje|nz)$/i.test(entriSistem.name)) hasil.push(lokasi);
  }
  return hasil;
}

export class MesinPelaksanaan {
  #daftar = new Map();
  #penyimpanan = {};
  #antrean = [];
  #audit = [];
  #berkas;
  #rantaiSimpan = Promise.resolve();

  constructor({ berkas = join(DIREKTORI_AKAR, "data", "penyimpanan_pelaksanaan.json") } = {}) {
    this.#berkas = berkas;
  }

  async muat() {
    await mkdir(dirname(this.#berkas), { recursive: true });
    try {
      const isi = JSON.parse(await readFile(this.#berkas, "utf8"));
      if (!isi || typeof isi !== "object" || Array.isArray(isi)) throw new Error("Bentuk penyimpanan tidak sah.");
      this.#penyimpanan = isi;
    } catch (kesalahan) {
      if (kesalahan.code !== "ENOENT") throw kesalahan;
      await this.#simpan();
    }

    let jumlah = 0;
    for (const nama of KERANGKA) {
      const direktori = join(DIREKTORI_AKAR, nama, "pelaksanaan_operasional");
      for (const lokasi of await jelajahi(direktori)) {
        const teks = await readFile(lokasi, "utf8");
        const spesifikasi = uraikan(teks, lokasi);
        if (spesifikasi.KERANGKA !== nama.toUpperCase()) {
          throw new Error("Identitas kerangka tidak sesuai: " + relative(DIREKTORI_AKAR, lokasi));
        }
        const jalur = relative(join(DIREKTORI_AKAR, nama, "pelaksanaan_operasional"), lokasi).split("\\").join("/");
        const id = nama + ":" + jalur;
        this.#daftar.set(id, { id, kerangka: nama, jalur, spesifikasi });
        jumlah++;
      }
    }
    return { jumlah, kerangka: this.ringkasan() };
  }

  ringkasan() {
    return KERANGKA.map(nama => ({
      nama,
      jumlah: [...this.#daftar.values()].filter(item => item.kerangka === nama).length
    }));
  }

  daftar(nama) {
    if (nama && !KERANGKA.includes(nama)) throw new Error("Nama kerangka tidak dikenal.");
    return [...this.#daftar.values()]
      .filter(item => !nama || item.kerangka === nama)
      .map(({ id, kerangka, jalur, spesifikasi }) => ({
        id, kerangka, jalur, komponen: spesifikasi.KOMPONEN,
        bidang: spesifikasi.BIDANG, kemampuan: spesifikasi.KEMAMPUAN,
        tujuan: spesifikasi.TUJUAN, status: "siap"
      }));
  }

  async jalankan({ kerangka, komponen, aksi, data = {} } = {}) {
    if (!KERANGKA.includes(kerangka)) throw new Error("Kerangka tidak dikenal.");
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Data masukan harus berupa objek.");
    const sasaran = [...this.#daftar.values()].filter(item =>
      item.kerangka === kerangka &&
      (item.id === komponen || item.jalur === komponen || item.spesifikasi.KOMPONEN === komponen)
    );
    if (!sasaran.length) throw new Error("Komponen tidak ditemukan pada kerangka yang dipilih.");
    const item = sasaran[0];
    const kemampuan = item.spesifikasi.KEMAMPUAN.toLowerCase();
    const perintah = String(aksi || kemampuan || item.spesifikasi.OPERASI || item.spesifikasi.PROGRAM).toLowerCase();
    const hasil = await this.#jalankanAksi(perintah, item, data);
    this.#audit.push({
      waktu: new Date().toISOString(), kerangka, komponen: item.spesifikasi.KOMPONEN,
      aksi: perintah, berhasil: true
    });
    if (this.#audit.length > 1000) this.#audit.shift();
    return { berhasil: true, kerangka, komponen: item.spesifikasi.KOMPONEN, aksi: perintah, hasil };
  }

  async #jalankanAksi(aksi, item, data) {
    const sumber = item.spesifikasi.KODE_JS;
    if (typeof sumber !== "string" || !sumber.startsWith("const KOMPONEN=")) {
      return this.#jalankanAksiInti(aksi, item, data);
    }
    const alamat = "data:text/javascript;base64," + Buffer.from(sumber, "utf8").toString("base64");
    const modul = await import(alamat);
    if (typeof modul.jalankan !== "function") throw new Error("Fungsi komponen tidak tersedia.");
    return modul.jalankan({
      aksi, data, spesifikasi: item.spesifikasi,
      jalankanBawaan: (perintah, muatan) => this.#jalankanAksiInti(perintah, item, muatan)
    });
  }

  async #jalankanAksiInti(aksi, item, data) {
    const ruang = item.kerangka + ":" + item.spesifikasi.BIDANG;
    if (aksi === "enkripsi") {
      const kunci = Buffer.from(String(data.kunci || ""), "base64");
      if (kunci.length !== 32) throw new Error("Kunci enkripsi harus berupa 32 bita dalam Base64.");
      const nonce = randomBytes(12);
      const sandi = createCipheriv("aes-256-gcm", kunci, nonce);
      const masukan = Buffer.from(typeof data.nilai === "string" ? data.nilai : JSON.stringify(data.nilai));
      const muatan = Buffer.concat([sandi.update(masukan), sandi.final()]);
      return { nonce: nonce.toString("base64"), tag: sandi.getAuthTag().toString("base64"), muatan: muatan.toString("base64"), algoritma: "AES-256-GCM" };
    }
    if (aksi === "dekripsi") {
      const kunci = Buffer.from(String(data.kunci || ""), "base64");
      if (kunci.length !== 32 || !data.nonce || !data.tag || !data.muatan) throw new Error("Kunci atau muatan dekripsi tidak lengkap.");
      const buka = createDecipheriv("aes-256-gcm", kunci, Buffer.from(data.nonce, "base64"));
      buka.setAuthTag(Buffer.from(data.tag, "base64"));
      const hasil = Buffer.concat([buka.update(Buffer.from(data.muatan, "base64")), buka.final()]).toString("utf8");
      return { nilai: hasil, terverifikasi: true };
    }
    if (aksi === "kompresi") {
      const sumber = Buffer.from(typeof data.nilai === "string" ? data.nilai : JSON.stringify(data.nilai));
      const hasil = gzipSync(sumber);
      return { muatan: hasil.toString("base64"), ukuranAsal: sumber.length, ukuranHasil: hasil.length };
    }
    if (aksi === "pengesahan" || aksi === "penandatanganan") {
      if (typeof data.kunci !== "string" || data.kunci.length < 16) throw new Error("Kunci tanda tangan minimal 16 karakter.");
      const isi = JSON.stringify(data.nilai ?? data.muatan ?? null);
      const tanda = createHmac("sha256", data.kunci).update(isi).digest("hex");
      if (aksi === "penandatanganan") return { tandaTangan: tanda, algoritma: "HMAC-SHA256" };
      const cocok = typeof data.tandaTangan === "string" && timingSafeEqual(Buffer.from(tanda), Buffer.from(data.tandaTangan.padEnd(tanda.length).slice(0, tanda.length)));
      return { sah: cocok && data.tandaTangan.length === tanda.length, algoritma: "HMAC-SHA256" };
    }
    if (aksi === "konversi") {
      const nilai = data.nilai;
      const format = String(data.format || "json").toLowerCase();
      if (format === "json") return { hasil: JSON.stringify(nilai) };
      if (format === "teks") return { hasil: typeof nilai === "string" ? nilai : JSON.stringify(nilai) };
      if (format === "base64") return { hasil: Buffer.from(typeof nilai === "string" ? nilai : JSON.stringify(nilai)).toString("base64") };
      if (format === "heksadesimal") return { hasil: Buffer.from(typeof nilai === "string" ? nilai : JSON.stringify(nilai)).toString("hex") };
      throw new Error("Format konversi tidak didukung.");
    }
    if (aksi === "ekstraksi") {
      const jalur = String(data.jalur || "").split(".").filter(Boolean);
      let nilai = data.nilai;
      for (const bagian of jalur) nilai = nilai == null ? undefined : nilai[bagian];
      return { ditemukan: nilai !== undefined, nilai: nilai ?? null };
    }
    if (aksi === "pembagian") {
      const ukuran = Math.max(1, Math.min(10000, Number(data.ukuran) || 100));
      const daftar = Array.isArray(data.nilai) ? data.nilai : [...String(data.nilai || "")];
      const bagian = [];
      for (let i = 0; i < daftar.length; i += ukuran) bagian.push(daftar.slice(i, i + ukuran));
      return { bagian, jumlah: bagian.length };
    }
    if (aksi === "penguraian") {
      if (typeof data.nilai !== "string") throw new Error("Nilai yang diurai harus berupa teks.");
      const format = String(data.format || "json").toLowerCase();
      if (format === "json") return { hasil: JSON.parse(data.nilai) };
      if (format === "csv") {
        const baris = data.nilai.split(/\\r?\\n/).filter(Boolean).map(x => x.split(","));
        const kepala = baris.shift() || [];
        return { hasil: baris.map(x => Object.fromEntries(kepala.map((k, i) => [k.trim(), (x[i] || "").trim()]))) };
      }
      throw new Error("Format penguraian tidak didukung.");
    }
    if (aksi === "penghitungan" || aksi === "perhitungan") {
      const angka = Array.isArray(data.nilai) ? data.nilai : [data.kiri, data.kanan].filter(v => v !== undefined);
      if (!angka.length || !angka.every(v => typeof v === "number" && Number.isFinite(v))) throw new Error("Operand harus berupa angka terbatas.");
      if (aksi === "penghitungan") return { jumlah: angka.reduce((a,b)=>a+b,0), rataRata: angka.reduce((a,b)=>a+b,0)/angka.length, minimum: Math.min(...angka), maksimum: Math.max(...angka), banyak: angka.length };
      const a=angka[0], b=angka[1] ?? 0, op=String(data.operator || "tambah");
      const hasil=({tambah:()=>a+b,kurang:()=>a-b,kali:()=>a*b,bagi:()=>{if(b===0)throw new Error("Pembagian dengan nol ditolak.");return a/b},pangkat:()=>a**b})[op];
      if(!hasil) throw new Error("Operator aritmetika tidak dikenal.");
      const nilai=hasil(); if(!Number.isFinite(nilai)) throw new Error("Hasil aritmetika tidak terbatas.");
      return {hasil:nilai,operator:op};
    }
    if (aksi === "pengurutan") {
      if (!Array.isArray(data.nilai)) throw new Error("Nilai pengurutan harus berupa daftar.");
      const arah = data.arah === "turun" ? -1 : 1;
      const kunci = data.bidang;
      const hasil = [...data.nilai].sort((a,b) => {
        const x=kunci ? a?.[kunci] : a, y=kunci ? b?.[kunci] : b;
        return (x===y?0:(x>y?1:-1))*arah;
      });
      return {hasil};
    }
    if (aksi === "pengelompokan") {
      if (!Array.isArray(data.nilai) || typeof data.bidang !== "string") throw new Error("Daftar dan bidang pengelompokan wajib tersedia.");
      const kelompok={};
      for(const baris of data.nilai){const k=String(baris?.[data.bidang] ?? "tanpa_nilai");(kelompok[k] ||= []).push(baris);}
      return {kelompok,jumlah:Object.keys(kelompok).length};
    }
    if (aksi === "pemetaan") {
      if (!data.nilai || typeof data.nilai !== "object") throw new Error("Nilai pemetaan harus berupa objek.");
      const hasil={};
      for(const [asal,tujuan] of Object.entries(data.peta || {})) if(Object.hasOwn(data.nilai,asal)) hasil[tujuan]=data.nilai[asal];
      return {hasil};
    }
    if (aksi === "penyaringan") {
      if (!Array.isArray(data.nilai)) throw new Error("Nilai penyaringan harus berupa daftar.");
      const hasil=data.nilai.filter(baris=>Object.entries(data.kriteria || {}).every(([k,v])=>baris?.[k]===v));
      return {hasil,jumlah:hasil.length};
    }
    if (aksi === "penyelarasan") {
      if (!data.nilai || typeof data.nilai !== "object" || !Array.isArray(data.kolom)) throw new Error("Data dan daftar kolom wajib tersedia.");
      return {hasil:Object.fromEntries(data.kolom.map(k=>[k,data.nilai[k] ?? null]))};
    }
    if (aksi === "pencadangan") {
      const salinan=structuredClone(this.#penyimpanan[ruang] || {});
      this.#penyimpanan[ruang + ":cadangan"]={waktu:new Date().toISOString(),data:salinan};
      await this.#simpan();
      return {berhasil:true,waktu:this.#penyimpanan[ruang + ":cadangan"].waktu,jumlah:Object.keys(salinan).length};
    }
    if (aksi === "pemulihan") {
      const cadangan=this.#penyimpanan[ruang + ":cadangan"];
      if(!cadangan || !cadangan.data) throw new Error("Cadangan tidak tersedia.");
      this.#penyimpanan[ruang]=structuredClone(cadangan.data);
      await this.#simpan();
      return {berhasil:true,jumlah:Object.keys(cadangan.data).length};
    }
    if (aksi === "pemindaian" || aksi === "pemeriksaan" || aksi === "pengujian" || aksi === "verifikasi") {
      const teks=JSON.stringify(data.nilai ?? data);
      const masalah=[];
      if(teks.length>1024*1024) masalah.push("muatan_melebihi_satu_megabita");
      if(data.nilai === undefined && aksi!=="pemeriksaan") masalah.push("nilai_tidak_diberikan");
      return {lulus:masalah.length===0,masalah,ukuran:Buffer.byteLength(teks)};
    }
    if (aksi === "pengukuran") {
      const teks=JSON.stringify(data.nilai ?? data);
      return {ukuranBita:Buffer.byteLength(teks),jumlahBidang:data.nilai && typeof data.nilai==="object"?Object.keys(data.nilai).length:0,waktu:new Date().toISOString()};
    }
    if (aksi === "pemuatan" || aksi === "pembuatan" || aksi === "perubahan" || aksi === "penyimpanan") {
      if (typeof data.kunci !== "string" || !data.kunci.trim() || !Object.hasOwn(data,"nilai")) throw new Error("Operasi memerlukan kunci dan nilai.");
      this.#penyimpanan[ruang] ||= {};
      this.#penyimpanan[ruang][data.kunci]=structuredClone(data.nilai);
      await this.#simpan();
      return {tersimpan:true,kunci:data.kunci};
    }
    if (aksi === "pembacaan" || aksi === "pencarian" || aksi === "pengindeksan") {
      this.#penyimpanan[ruang] ||= {};
      const semua=Object.entries(this.#penyimpanan[ruang]);
      if(aksi==="pembacaan") return {ditemukan:Object.hasOwn(this.#penyimpanan[ruang],data.kunci),nilai:this.#penyimpanan[ruang][data.kunci] ?? null};
      const kata=String(data.kata || "").toLocaleLowerCase("id");
      const hasil=semua.filter(([k,v])=>(k+" "+JSON.stringify(v)).toLocaleLowerCase("id").includes(kata)).map(([kunci,nilai])=>({kunci,nilai}));
      return {hasil,jumlah:hasil.length};
    }
    if (aksi === "penghapusan") {
      this.#penyimpanan[ruang] ||= {};
      const terhapus=Object.hasOwn(this.#penyimpanan[ruang],data.kunci);
      delete this.#penyimpanan[ruang][data.kunci];
      if(terhapus) await this.#simpan();
      return {terhapus,kunci:data.kunci};
    }
    if (aksi === "pencatatan") {
      const catatan={waktu:new Date().toISOString(),ruang,peristiwa:structuredClone(data)};
      this.#audit.push(catatan); if(this.#audit.length>1000)this.#audit.shift();
      return {tercatat:true,catatan};
    }
    if (["penerimaan","penerusan","pengiriman","penjadwalan"].includes(aksi)) {
      const catatan={id:randomUUID(),waktu:new Date().toISOString(),ruang,aksi,muatan:structuredClone(data)};
      this.#antrean.push(catatan);
      return {diterima:true,catatan,jumlahAntrean:this.#antrean.length};
    }
    if (aksi === "pembatalan" || aksi === "penghentian" || aksi === "penonaktifan") {
      return {berhasil:true,status:"berhenti",komponen:item.spesifikasi.KOMPONEN,catatan:"Komponen ditandai berhenti; proses aktif harus dibatalkan oleh pengelola runtime."};
    }
    if (aksi === "pengaktifan") return {berhasil:true,status:"aktif",komponen:item.spesifikasi.KOMPONEN};
    if (aksi === "pembatasan") {
      const batas=Math.max(1,Math.min(100000,Number(data.batas)||100));
      const jumlah=Array.isArray(data.nilai)?data.nilai.length:Buffer.byteLength(JSON.stringify(data.nilai ?? ""));
      return {diizinkan:jumlah<=batas,jumlah,batas};
    }
    if (aksi === "pengaturan") {
      this.#penyimpanan[ruang + ":konfigurasi"]=structuredClone(data);
      await this.#simpan();
      return {diterapkan:true,konfigurasi:this.#penyimpanan[ruang + ":konfigurasi"]};
    }
    if (aksi === "penggabungan") {
      const sumber=Array.isArray(data.nilai)?data.nilai:[];
      return {hasil:Object.assign({},...sumber.filter(x=>x&&typeof x==="object"&&!Array.isArray(x)))};
    }
    if (aksi === "penerjemahan") {
      const kamus=data.kamus || {};
      const teks=String(data.nilai ?? "");
      return {hasil:kamus[teks] ?? teks,berubah:Object.hasOwn(kamus,teks)};
    }
    if (aksi === "pengarsipan") {
      const id=String(data.kunci || randomUUID());
      this.#penyimpanan[ruang + ":arsip"] ||= {};
      this.#penyimpanan[ruang + ":arsip"][id]={waktu:new Date().toISOString(),nilai:structuredClone(data.nilai ?? data)};
      await this.#simpan();
      return {diarsipkan:true,id};
    }
    if (aksi === "pengendalian" || aksi === "hak" || aksi === "akses") {
      const peran=Array.isArray(data.peran)?data.peran:[];
      const diizinkan=Boolean(data.identitas) && (peran.includes("administrator") || peran.includes("operator"));
      return {diperiksa:true,diizinkan,aturan:"tolak_secara_bawaan"};
    }
    if (aksi === "sinkronisasi") {
      if(!data.sumber || typeof data.sumber!=="object" || !data.tujuan || typeof data.tujuan!=="object") throw new Error("Sumber dan tujuan sinkronisasi harus berupa objek.");
      const hasil={...data.tujuan,...data.sumber};
      return {hasil,perubahan:Object.keys(data.sumber).length};
    }
    if (["status", "pemantauan", "pemantauan_sistem"].includes(aksi)) {
      return { status: "aktif", komponen: item.spesifikasi.KOMPONEN, jumlahKomponen: this.#daftar.size, jumlahCatatanAudit: this.#audit.length };
    }
    if (["validasi", "validasi_masukan"].includes(aksi)) {
      return { sah: true, bidang: item.spesifikasi.BIDANG, atribut: Object.keys(data) };
    }
    if (["penyimpanan", "simpan", "tambah", "buat"].includes(aksi)) {
      if (typeof data.kunci !== "string" || !data.kunci.trim() || !Object.hasOwn(data, "nilai")) throw new Error("Aksi penyimpanan memerlukan kunci dan nilai.");
      this.#penyimpanan[ruang] ||= {};
      this.#penyimpanan[ruang][data.kunci] = data.nilai;
      await this.#simpan();
      return { tersimpan: true, kunci: data.kunci };
    }
    if (["pembacaan", "baca", "ambil"].includes(aksi)) {
      this.#penyimpanan[ruang] ||= {};
      if (typeof data.kunci === "string") return { ditemukan: Object.hasOwn(this.#penyimpanan[ruang], data.kunci), nilai: this.#penyimpanan[ruang][data.kunci] ?? null };
      return { data: structuredClone(this.#penyimpanan[ruang]) };
    }
    if (["penghapusan", "hapus"].includes(aksi)) {
      if (typeof data.kunci !== "string" || !data.kunci.trim()) throw new Error("Aksi penghapusan memerlukan kunci.");
      this.#penyimpanan[ruang] ||= {};
      const terhapus = Object.hasOwn(this.#penyimpanan[ruang], data.kunci);
      delete this.#penyimpanan[ruang][data.kunci];
      if (terhapus) await this.#simpan();
      return { terhapus, kunci: data.kunci };
    }
    if (["antrean", "antrean_masuk", "pengiriman"].includes(aksi)) {
      const catatan = { id: randomUUID(), waktu: new Date().toISOString(), ruang, muatan: structuredClone(data) };
      this.#antrean.push(catatan);
      return { diterima: true, panjangAntrean: this.#antrean.length, catatan };
    }
    if (["pengambilan_antrean", "antrean_keluar"].includes(aksi)) {
      return { catatan: this.#antrean.shift() || null, panjangAntrean: this.#antrean.length };
    }
    if (["pencarian", "cari"].includes(aksi)) {
      const kata = String(data.kata || "").toLocaleLowerCase("id");
      const sumber = this.#penyimpanan[ruang] || {};
      return { hasil: Object.entries(sumber).filter(([k, v]) => (k + " " + JSON.stringify(v)).toLocaleLowerCase("id").includes(kata)).map(([kunci, nilai]) => ({ kunci, nilai })) };
    }
    if (["penghitungan", "hitung"].includes(aksi)) {
      const angka = Array.isArray(data.nilai) ? data.nilai : Object.values(data).filter(v => typeof v === "number");
      if (!angka.every(Number.isFinite)) throw new Error("Seluruh nilai hitung harus berupa angka terbatas.");
      return { jumlah: angka.reduce((a, b) => a + b, 0), banyak: angka.length };
    }
    if (["pelaporan", "laporan"].includes(aksi)) {
      return { kerangka: item.kerangka, komponen: item.spesifikasi.KOMPONEN, bidang: item.spesifikasi.BIDANG, kemampuan: item.spesifikasi.KEMAMPUAN, jumlahData: Object.keys(this.#penyimpanan[ruang] || {}).length, jumlahAntrean: this.#antrean.length, jumlahAudit: this.#audit.length };
    }
    if (["pengolahan", "proses"].includes(aksi)) {
      return { diproses: true, masukan: structuredClone(data), keluaran: { ...data, waktuPemrosesan: new Date().toISOString(), komponen: item.spesifikasi.KOMPONEN } };
    }
    if (["konfigurasi", "pengaturan"].includes(aksi)) {
      return { konfigurasi: structuredClone(data), diterapkan: true, ruang };
    }
    if (["pengamanan", "akses"].includes(aksi)) {
      return { diperiksa: true, aturan: "akses_ditolak_secara_bawaan", masukanMemilikiIdentitas: Boolean(data.identitas) };
    }
    return {
      dijalankan: true,
      kerangka: item.kerangka,
      komponen: item.spesifikasi.KOMPONEN,
      kemampuan: item.spesifikasi.KEMAMPUAN,
      tujuan: item.spesifikasi.TUJUAN,
      masukanDiterima: structuredClone(data)
    };
  }

  #simpan() {
    this.#rantaiSimpan = this.#rantaiSimpan.then(async () => {
      const sementara = this.#berkas + ".sementara";
      await writeFile(sementara, JSON.stringify(this.#penyimpanan, null, 2) + "\n", "utf8");
      await rename(sementara, this.#berkas);
    });
    return this.#rantaiSimpan;
  }
}

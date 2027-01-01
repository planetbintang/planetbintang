import { chromium } from "playwright";
import { promises as fs } from "node:fs";
import dns from "node:dns/promises";
import tls from "node:tls";
import path from "node:path";

const akar = process.cwd();
const folder = path.join(akar, "pengaktifan_domain_pb", "cuplikan_otomatis");
await fs.mkdir(folder, { recursive: true });

const sasaran = [
  { nama: "planetbintang.io", berkas: "planetbintang_io.png" },
  { nama: "planetbintang.com", berkas: "planetbintang_com.png" }
];

function kutip(nilai) {
  return JSON.stringify(String(nilai ?? ""));
}

async function periksaDns(nama) {
  const hasil = { alamat_ipv4: [], alamat_ipv6: [], nameserver: [], kesalahan: [] };
  for (const [jenis, metode] of [
    ["alamat_ipv4", () => dns.resolve4(nama)],
    ["alamat_ipv6", () => dns.resolve6(nama)],
    ["nameserver", () => dns.resolveNs(nama)]
  ]) {
    try { hasil[jenis] = await metode(); }
    catch (galat) { hasil.kesalahan.push(jenis + ": " + galat.code); }
  }
  return hasil;
}

function periksaTls(nama) {
  return new Promise((selesai) => {
    const soket = tls.connect({
      host: nama,
      port: 443,
      servername: nama,
      rejectUnauthorized: true,
      timeout: 12000
    }, () => {
      const sertifikat = soket.getPeerCertificate();
      const hasil = {
        valid: soket.authorized,
        otoritas: soket.authorizationError || "",
        subjek: sertifikat.subject?.CN || "",
        nama_alternatif: sertifikat.subjectaltname || "",
        berlaku_mulai: sertifikat.valid_from || "",
        berlaku_sampai: sertifikat.valid_to || "",
        penerbit: sertifikat.issuer?.O || sertifikat.issuer?.CN || ""
      };
      soket.end();
      selesai(hasil);
    });
    soket.setTimeout(12000, () => {
      soket.destroy(new Error("Batas waktu TLS terlampaui"));
    });
    soket.on("error", (galat) => selesai({
      valid: false,
      otoritas: galat.code || galat.message
    }));
  });
}

const peramban = await chromium.launch({ headless: true });
const hasilAkhir = [];

try {
  for (const sasaranDomain of sasaran) {
    const waktu = new Date().toISOString();
    const rekam = {
      domain: sasaranDomain.nama,
      waktu_pemeriksaan_utc: waktu,
      url: "https://" + sasaranDomain.nama + "/",
      berhasil: false,
      status_http: null,
      url_akhir: "",
      cuplikan: "",
      hash_sha256: "",
      dns: await periksaDns(sasaranDomain.nama),
      tls: await periksaTls(sasaranDomain.nama),
      keterangan: ""
    };

    const halaman = await peramban.newPage({
      viewport: { width: 1440, height: 1000 },
      deviceScaleFactor: 1
    });

    try {
      const tanggapan = await halaman.goto(rekam.url, {
        waitUntil: "domcontentloaded",
        timeout: 60000
      });
      await halaman.waitForTimeout(1800);

      const urlAkhir = new URL(halaman.url());
      rekam.status_http = tanggapan?.status() ?? null;
      rekam.url_akhir = halaman.url();

      const hostSesuai = urlAkhir.hostname === sasaranDomain.nama ||
        urlAkhir.hostname === "www." + sasaranDomain.nama;
      const tlsSesuai = urlAkhir.protocol === "https:" && rekam.tls.valid;
      const httpSesuai = rekam.status_http !== null &&
        rekam.status_http >= 200 && rekam.status_http < 300;

      if (httpSesuai && hostSesuai && tlsSesuai) {
        const tujuan = path.join(folder, sasaranDomain.berkas);
        await halaman.screenshot({ path: tujuan, fullPage: true, animations: "disabled" });
        const { createHash } = await import("node:crypto");
        const isi = await fs.readFile(tujuan);
        rekam.hash_sha256 = createHash("sha256").update(isi).digest("hex");
        rekam.cuplikan = sasaranDomain.berkas;
        rekam.berhasil = true;
        rekam.keterangan = "Cuplikan asli diambil langsung dari halaman HTTPS dengan kode HTTP sukses dan sertifikat tervalidasi.";
      } else {
        rekam.keterangan = "Cuplikan tidak diterbitkan. Syarat gagal: " +
          (!httpSesuai ? "status HTTP bukan 2xx; " : "") +
          (!hostSesuai ? "host akhir berbeda; " : "") +
          (!tlsSesuai ? "HTTPS atau validasi sertifikat gagal; " : "");
        await fs.rm(path.join(folder, sasaranDomain.berkas), { force: true });
      }
    } catch (galat) {
      rekam.keterangan = "Pengambilan gagal: " + (galat.message || String(galat));
      await fs.rm(path.join(folder, sasaranDomain.berkas), { force: true });
    } finally {
      await halaman.close();
    }

    hasilAkhir.push(rekam);
    console.log(sasaranDomain.nama + ": " + (rekam.berhasil ? "CUPLIKAN TERSIMPAN" : "BELUM TERVERIFIKASI") + " — " + rekam.keterangan);
  }
} finally {
  await peramban.close();
}

const baris = [
  "sistem: PLANETBINTANG",
  "jenis: hasil_cuplikan_otomatis",
  "pembaruan_utc: " + kutip(new Date().toISOString()),
  "catatan: " + kutip("Hanya gambar yang lulus pemeriksaan HTTPS, sertifikat, host, dan HTTP 2xx yang disimpan."),
  "domain:"
];

for (const rekam of hasilAkhir) {
  baris.push("  " + rekam.domain + ":");
  baris.push("    berhasil: " + (rekam.berhasil ? "true" : "false"));
  baris.push("    waktu_pemeriksaan_utc: " + kutip(rekam.waktu_pemeriksaan_utc));
  baris.push("    status_http: " + (rekam.status_http ?? "null"));
  baris.push("    url_akhir: " + kutip(rekam.url_akhir));
  baris.push("    cuplikan: " + kutip(rekam.cuplikan));
  baris.push("    hash_sha256: " + kutip(rekam.hash_sha256));
  baris.push("    tls_valid: " + (rekam.tls.valid ? "true" : "false"));
  baris.push("    tls_subjek: " + kutip(rekam.tls.subjek));
  baris.push("    tls_penerbit: " + kutip(rekam.tls.penerbit));
  baris.push("    tls_berlaku_sampai: " + kutip(rekam.tls.berlaku_sampai));
  baris.push("    dns_ipv4: [" + rekam.dns.alamat_ipv4.map(kutip).join(", ") + "]");
  baris.push("    dns_ipv6: [" + rekam.dns.alamat_ipv6.map(kutip).join(", ") + "]");
  baris.push("    nameserver: [" + rekam.dns.nameserver.map(kutip).join(", ") + "]");
  baris.push("    keterangan: " + kutip(rekam.keterangan));
}

await fs.writeFile(
  path.join(folder, "status_cuplikan_otomatis.yaml"),
  baris.join("\n") + "\n",
  "utf8"
);

if (hasilAkhir.some((rekam) => !rekam.berhasil)) {
  process.exitCode = 1;
}

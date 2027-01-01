import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { lookup } from "node:dns/promises";
import tls from "node:tls";

const akar = process.cwd();
const domainDaftar = ["planetbintang.io", "planetbintang.com"];
const waktu = new Date().toISOString();
const hasil = { waktu_pemeriksaan: waktu, sistem: "PLANETBINTANG", cabang: process.env.GITHUB_REF_NAME || "io", domain: {}, integritas_berkas: [], regex: [], gerbang: {} };

const tambahRegex = (nama, nilai, pola) => {
  const lulus = pola.test(nilai);
  hasil.regex.push({ pemeriksaan: nama, status: lulus ? "lulus" : "gagal" });
  return lulus;
};

async function ambil(url, batas = 12000) {
  const pengendali = new AbortController();
  const timer = setTimeout(() => pengendali.abort(), batas);
  try {
    return await fetch(url, { signal: pengendali.signal, headers: { "accept": "application/json" }, redirect: "follow" });
  } finally { clearTimeout(timer); }
}

async function doh(nama, jenis) {
  const url = "https://dns.google/resolve?name=" + encodeURIComponent(nama) + "&type=" + encodeURIComponent(jenis) + "&do=true";
  const r = await ambil(url);
  if (!r.ok) throw new Error("DNS-over-HTTPS HTTP " + r.status);
  return await r.json();
}

async function rdap(domain) {
  const indeks = await ambil("https://data.iana.org/rdap/dns.json");
  if (!indeks.ok) throw new Error("Indeks RDAP IANA tidak dapat diakses");
  const data = await indeks.json();
  const tld = domain.split(".").pop().toLowerCase();
  const baris = data.services.find(x => x[0].some(v => v.toLowerCase() === tld));
  if (!baris) throw new Error("Layanan RDAP untuk TLD tidak ditemukan");
  let terakhir;
  for (const dasar of baris[1]) {
    try {
      const r = await ambil(dasar.replace(/\/$/, "") + "/domain/" + encodeURIComponent(domain));
      if (r.status === 404) return { ditemukan: false, status_http: 404 };
      if (!r.ok) throw new Error("RDAP HTTP " + r.status);
      const d = await r.json();
      const entitas = Array.isArray(d.entities) ? d.entities : [];
      return {
        ditemukan: true,
        nama_domain_cocok: String(d.ldhName || "").toLowerCase() === domain,
        registrar_tercantum: entitas.some(e => (e.roles || []).includes("registrar")),
        registran_tercantum: entitas.some(e => (e.roles || []).includes("registrant")),
        nameserver_tercantum: Array.isArray(d.nameservers) && d.nameservers.length > 0,
        dnssec_didelegasikan: Boolean(d.secureDNS?.delegationSigned),
        status_registrasi: Array.isArray(d.status) ? d.status : [],
        tanggal_peristiwa_tersedia: Array.isArray(d.events) && d.events.length > 0
      };
    } catch (e) { terakhir = e; }
  }
  throw terakhir || new Error("RDAP tidak memberikan jawaban");
}

async function tlsPeriksa(domain) {
  return await new Promise((selesai) => {
    const soket = tls.connect({ host: domain, port: 443, servername: domain, rejectUnauthorized: true, timeout: 10000 }, () => {
      const sertifikat = soket.getPeerCertificate();
      const cocok = tls.checkServerIdentity(domain, sertifikat);
      const data = {
        tersambung: true,
        rantai_tepercaya: soket.authorized,
        nama_host_cocok: !cocok,
        penerbit: sertifikat.issuer?.O || sertifikat.issuer?.CN || "",
        berlaku_sampai: sertifikat.valid_to || "",
        sidik_jari_sha256: sertifikat.fingerprint256 || "",
        versi_tls: soket.getProtocol() || ""
      };
      soket.end();
      selesai(data);
    });
    soket.setTimeout(10000, () => { soket.destroy(new Error("Waktu TLS habis")); });
    soket.on("error", e => selesai({ tersambung: false, kesalahan: e.message }));
  });
}

async function periksaDomain(domain) {
  const d = { domain, regex_domain: tambahRegex("format domain " + domain, domain, /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/), rdap: {}, dns: {}, https: {}, status_registran: "belum_diverifikasi", status_kendali_registrar: "belum_diverifikasi", status_kepemilikan_hukum: "belum_diverifikasi" };
  try { d.rdap = await rdap(domain); } catch (e) { d.rdap = { dapat_diperiksa: false, kesalahan: e.message }; }
  for (const jenis of ["NS", "A", "AAAA", "DS"]) {
    try {
      const jawaban = await doh(domain, jenis);
      d.dns[jenis] = { status: jawaban.Status, jumlah: (jawaban.Answer || []).length, data_tersedia: (jawaban.Answer || []).length > 0, dnssec_ad: Boolean(jawaban.AD) };
    } catch (e) { d.dns[jenis] = { dapat_diperiksa: false, kesalahan: e.message }; }
  }
  try {
    const jawaban = await doh("www." + domain, "A");
    d.dns.www_A = { status: jawaban.Status, jumlah: (jawaban.Answer || []).length };
  } catch (e) { d.dns.www_A = { dapat_diperiksa: false, kesalahan: e.message }; }
  try {
    const r = await ambil("https://" + domain + "/", 15000);
    d.https = { dapat_diakses: true, status_http: r.status, url_akhir_host: new URL(r.url).hostname, pengalihan_host_sesuai: new URL(r.url).hostname === domain || new URL(r.url).hostname === "www." + domain };
  } catch (e) { d.https = { dapat_diakses: false, kesalahan: e.message }; }
  d.tls = await tlsPeriksa(domain);
  d.status_teknis_dns = d.dns.NS?.data_tersedia && d.dns.NS.status === 0 ? "terdeteksi" : "belum_lulus";
  d.status_teknis_https = d.https.dapat_diakses && d.https.status_http >= 200 && d.https.status_http < 400 && d.tls.rantai_tepercaya && d.tls.nama_host_cocok ? "lulus" : "belum_lulus";
  return d;
}

async function periksaBerkas(path) {
  try {
    const isi = await readFile(resolve(akar, path));
    const teks = isi.toString("utf8");
    const utf8Sah = Buffer.from(teks, "utf8").equals(isi);
    const hash = createHash("sha256").update(isi).digest("hex");
    hasil.integritas_berkas.push({ berkas: path, status: isi.length > 0 && utf8Sah ? "lulus" : "gagal", ukuran_bita: isi.length, sha256: hash, utf8_sah: utf8Sah });
  } catch (e) {
    hasil.integritas_berkas.push({ berkas: path, status: "gagal", kesalahan: e.message });
  }
}

for (const domain of domainDaftar) hasil.domain[domain] = await periksaDomain(domain);

await periksaBerkas("pengaktifan_domain_pb/register_kepemilikan_domain_pb.yaml");
await periksaBerkas("pengaktifan_domain_pb/register_status_operasional_domain_pb.yaml");
await periksaBerkas("pengaktifan_domain_pb/konfigurasi_keamanan_domain_pb.yaml");
await periksaBerkas("pengaktifan_domain_pb/dokumen_kepemilikan_domain_pb.html");
await periksaBerkas("pengaktifan_domain_pb/pemeriksa_pengesahan_registran.mjs");

hasil.gerbang = {
  format_domain: hasil.regex.every(x => x.status === "lulus"),
  integritas_biner_dan_sha256: hasil.integritas_berkas.length === 5 && hasil.integritas_berkas.every(x => x.status === "lulus"),
  bukti_registran_tersedia: false,
  dokumen_legal_cocok: false,
  kendali_akun_registrar_diuji: false,
  persetujuan_pemilik: false,
  catatan: "RDAP, DNS, HTTPS, dan TLS adalah pemeriksaan teknis. Tidak satu pun menggantikan bukti registran, dokumen legal, akses akun registrar, atau persetujuan pemegang hak."
};
hasil.status_akhir = Object.values(hasil.domain).every(d => d.status_teknis_dns === "terdeteksi" && d.status_teknis_https === "lulus") && hasil.gerbang.integritas_biner_dan_sha256 && hasil.gerbang.bukti_registran_tersedia && hasil.gerbang.dokumen_legal_cocok && hasil.gerbang.kendali_akun_registrar_diuji && hasil.gerbang.persetujuan_pemilik ? "menunggu_pengesahan_akhir" : "belum_terverifikasi";

const yaml = (v, inden = 0) => {
  const sp = " ".repeat(inden);
  if (Array.isArray(v)) return v.map(x => sp + "- " + (x && typeof x === "object" ? "\\n" + yaml(x, inden + 2) : JSON.stringify(x))).join("\\n");
  if (v && typeof v === "object") return Object.entries(v).map(([k, x]) => {
    const nama = /^[a-zA-Z0-9_.-]+$/.test(k) ? k : JSON.stringify(k);
    return sp + nama + ":" + (x && typeof x === "object" ? "\\n" + yaml(x, inden + 2) : " " + JSON.stringify(x));
  }).join("\\n");
  return sp + JSON.stringify(v);
};

const ringkasan = [
  "# HASIL PEMERIKSAAN PENGESAHAN REGISTRAN PB",
  "",
  "Waktu UTC: " + waktu,
  "Status akhir: " + hasil.status_akhir,
  "",
  ...domainDaftar.flatMap(domain => {
    const d = hasil.domain[domain];
    return ["## " + domain, "- Registran hukum: BELUM DIVERIFIKASI", "- RDAP: " + (d.rdap.ditemukan ? "catatan ditemukan; bukan bukti identitas pemilik" : "belum dapat disahkan"), "- DNS: " + d.status_teknis_dns, "- HTTPS/TLS: " + d.status_teknis_https, ""];
  }),
  "## Integritas berkas",
  ...hasil.integritas_berkas.map(x => "- " + x.berkas + ": " + x.status + (x.sha256 ? " · SHA-256 " + x.sha256 : "")),
  "",
  "## Batas pengesahan",
  "Status kepemilikan tidak diubah otomatis. Lampirkan bukti registrar dan dokumen legal melalui penyimpanan privat, lalu lakukan pemeriksaan administratif yang sah."
].join("\n");

await mkdir(resolve(akar, "hasil_pengesahan_pb"), { recursive: true });
await writeFile(resolve(akar, "hasil_pengesahan_pb/laporan_pengesahan_registran.yaml"), yaml(hasil) + "\n");
await writeFile(resolve(akar, "hasil_pengesahan_pb/ringkasan_pengesahan_registran.md"), ringkasan + "\n");
console.log(ringkasan);
if (!hasil.gerbang.format_domain || !hasil.gerbang.integritas_biner_dan_sha256) process.exitCode = 1;

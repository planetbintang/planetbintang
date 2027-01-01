import { createHash } from "node:crypto";
import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const jalankan = promisify(execFile);
const akar = process.cwd();
const waktu = new Date().toISOString();
const domain = ["planetbintang.io", "planetbintang.com"];
const wajib = ["PB_NS1", "PB_NS2", "PB_DNS_PRIMARY_IP", "PB_DNS_SECONDARY_IP", "PB_DOMAIN_IO_IPV4", "PB_DOMAIN_COM_IPV4", "PB_APPROVAL_ID"];
const env = Object.fromEntries(wajib.map(k => [k, process.env[k] || ""]));
const hasil = { sistem: "INTEGRITAS_MANDIRI_PLANETBINTANG", waktu, cabang: process.env.GITHUB_REF_NAME || "io", mode: process.env.PB_APPLY_DNS === "1" ? "penerapan_lokal_diminta" : "pemeriksaan_saja", domain: {}, pemeriksaan: [], status: "belum_lulus" };
const cek = (nama, lulus, rincian) => hasil.pemeriksaan.push({ nama, status: lulus ? "lulus" : "belum_lulus", rincian });

function ipv4Publik(v) {
  if (!/^\d{1,3}(?:\.\d{1,3}){3}$/.test(v)) return false;
  const a = v.split(".").map(Number);
  if (a.some(n => n < 0 || n > 255)) return false;
  const [x,y] = a;
  return !(x === 0 || x === 10 || x === 127 || x >= 224 || (x === 169 && y === 254) || (x === 172 && y >= 16 && y <= 31) || (x === 192 && y === 168));
}
function namaHost(v) {
  return typeof v === "string" && v.length <= 253 && /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(v);
}
function namaDomain(v) { return namaHost(v) && !v.startsWith("www."); }

for (const k of wajib) cek("variabel_" + k, Boolean(env[k]), env[k] ? "tersedia" : "belum_diisi_di_lingkungan_aman");
cek("nama_nameserver_primer", namaHost(env.PB_NS1), "format nama host");
cek("nama_nameserver_sekunder", namaHost(env.PB_NS2), "format nama host");
cek("nameserver_berbeda", Boolean(env.PB_NS1 && env.PB_NS2 && env.PB_NS1.toLowerCase() !== env.PB_NS2.toLowerCase()), "primer dan sekunder harus berbeda");
cek("ip_dns_primer_publik", ipv4Publik(env.PB_DNS_PRIMARY_IP), "IPv4 publik");
cek("ip_dns_sekunder_publik", ipv4Publik(env.PB_DNS_SECONDARY_IP), "IPv4 publik");
cek("ip_situs_io_publik", ipv4Publik(env.PB_DOMAIN_IO_IPV4), "IPv4 publik");
cek("ip_situs_com_publik", ipv4Publik(env.PB_DOMAIN_COM_IPV4), "IPv4 publik");
cek("persetujuan_perubahan", /^[A-Z0-9_]{6,80}$/.test(env.PB_APPROVAL_ID), "ID persetujuan tercatat");
cek("zona_tidak_saling_mengganti", domain.length === 2 && new Set(domain).size === 2, "zona .io dan .com dipisahkan");

for (const nama of domain) {
  const alamat = nama.endsWith(".io") ? env.PB_DOMAIN_IO_IPV4 : env.PB_DOMAIN_COM_IPV4;
  hasil.domain[nama] = {
    layanan: nama.endsWith(".io") ? "situs_utama_PB" : "gerbang_√PB",
    alamat_ipv4_terisi: ipv4Publik(alamat),
    status_zona: "belum_diterapkan",
    status_delegasi_registrar: "belum_diverifikasi",
    status_dnssec: "belum_diverifikasi",
    status_tls: "belum_diverifikasi"
  };
}

const berkasIntegritas = [
  "pengaktifan_domain_pb/konfigurasi_keamanan_domain_pb.yaml",
  "pengaktifan_domain_pb/register_status_operasional_domain_pb.yaml",
  "pengaktifan_domain_pb/konfigurasi_kendali_mandiri_pb.yaml",
  "pengaktifan_domain_pb/pengendali_integritas_mandiri_pb.mjs"
];
hasil.integritas = [];
for (const p of berkasIntegritas) {
  try {
    const b = await readFile(resolve(akar,p));
    hasil.integritas.push({ berkas:p, ukuran:b.length, sha256:createHash("sha256").update(b).digest("hex"), status:b.length ? "lulus" : "gagal" });
  } catch(e) { hasil.integritas.push({ berkas:p, status:"gagal", kesalahan:e.message }); }
}
cek("integritas_berkas_sha256", hasil.integritas.length === berkasIntegritas.length && hasil.integritas.every(x=>x.status==="lulus"), "hash SHA-256 dihitung dari byte berkas");

const siap = hasil.pemeriksaan.every(x=>x.status==="lulus") && hasil.integritas.every(x=>x.status==="lulus");
if (process.env.PB_APPLY_DNS === "1") {
  if (!siap) {
    cek("penerapan_zona_dns", false, "ditolak: gerbang konfigurasi atau integritas belum lulus");
  } else {
    const direktori = process.env.PB_DNS_ZONE_DIR;
    if (!direktori || !direktori.startsWith("/")) {
      cek("direktori_zona_dns", false, "PB_DNS_ZONE_DIR harus berupa direktori absolut pada peladen PB");
    } else {
      for (const nama of domain) {
        const alamat = nama.endsWith(".io") ? env.PB_DOMAIN_IO_IPV4 : env.PB_DOMAIN_COM_IPV4;
        const serial = Number(waktu.slice(0,10).replace(/-/g,"") + "01");
        const zona = "$ORIGIN " + nama + ".\n$TTL 300\n@ IN SOA " + env.PB_NS1 + ". hostmaster." + nama + ". ( " + serial + " 3600 900 1209600 300 )\n@ IN NS " + env.PB_NS1 + ".\n@ IN NS " + env.PB_NS2 + ".\n@ IN A " + alamat + "\nwww IN CNAME @\n";
        const tujuan = resolve(direktori, nama + ".zona");
        try {
          await mkdir(dirname(tujuan), { recursive:true });
          await writeFile(tujuan, zona, { mode:0o640 });
          await jalankan("named-checkzone", [nama,tujuan], { timeout:15000 });
          await jalankan("rndc", ["reload",nama], { timeout:15000 });
          hasil.domain[nama].status_zona = "diterapkan_dan_dimuat_ulang_lokal";
        } catch(e) {
          hasil.domain[nama].status_zona = "gagal";
          hasil.domain[nama].kesalahan = String(e.stderr || e.message).slice(0,1000);
        }
      }
      cek("penerapan_zona_dns", domain.every(n=>hasil.domain[n].status_zona==="diterapkan_dan_dimuat_ulang_lokal"), "zona lokal divalidasi named-checkzone dan dimuat ulang melalui rndc");
    }
  }
} else {
  cek("penerapan_zona_dns", false, "mode pemeriksaan saja; tetapkan PB_APPLY_DNS=1 hanya pada peladen DNS PB setelah seluruh gerbang dan persetujuan siap");
}

hasil.status = hasil.pemeriksaan.every(x=>x.status==="lulus") && hasil.integritas.every(x=>x.status==="lulus") ? "pemeriksaan_lulus_belum_mengesahkan_delegasi_dan_kepemilikan" : "belum_lulus";
hasil.catatan = "Penerapan zona lokal tidak mengubah delegasi registrar, DS DNSSEC, hak registran, server web, atau TLS. Semua itu memerlukan bukti dan pengujian tersendiri.";
const keluaran = resolve(akar,"hasil_pengesahan_pb");
await mkdir(keluaran,{recursive:true});
const serial = JSON.stringify(hasil,null,2);
await writeFile(resolve(keluaran,"laporan_integritas_mandiri_pb.log"), serial + "\n");
const baris = ["# HASIL INTEGRITAS MANDIRI PLANETBINTANG","", "Waktu: "+waktu,"Status: "+hasil.status,"Mode: "+hasil.mode,"", "## Pemeriksaan", ...hasil.pemeriksaan.map(x=>"- "+x.nama+": "+x.status+" — "+x.rincian),"","## Integritas SHA-256",...hasil.integritas.map(x=>"- "+x.berkas+": "+x.status+(x.sha256?" · "+x.sha256:"")),"","## Batas aktivasi",hasil.catatan];
await writeFile(resolve(keluaran,"laporan_integritas_mandiri_pb.md"),baris.join("\n")+"\n");
const audit = resolve(keluaran,"riwayat_integritas_mandiri_pb.log");
let sebelumnya = "";
try { sebelumnya = (await readFile(audit,"utf8")).trim().split("\n").at(-1) || ""; } catch {}
const hashSebelumnya = sebelumnya ? sebelumnya.split("|")[0] : "AWAL";
const hashKini = createHash("sha256").update(hashSebelumnya+"|"+serial).digest("hex");
await appendFile(audit,hashKini+"|"+hashSebelumnya+"|"+waktu+"|"+hasil.status+"\n");
console.log(baris.join("\n"));
if (process.env.PB_APPLY_DNS === "1" && hasil.pemeriksaan.some(x=>x.status!=="lulus")) process.exitCode=2;

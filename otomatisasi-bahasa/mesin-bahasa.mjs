#!/usr/bin/env node
/**
 * Mesin Bahasa PlanetBintang
 * Menerjemahkan teks antarmuka/dokumentasi yang dikenali tanpa mengubah
 * identifier, nama fungsi, kunci JSON, protokol, atau sintaks program.
 *
 * Cakupan lintas repositori memerlukan rahasia PLANETBINTANG_TOKEN
 * dengan akses baca/tulis ke seluruh repositori sasaran.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

const API = "https://api.github.com";
const OWNER = process.env.GITHUB_OWNER || "planetbintang";
const TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
const DRY_RUN = process.env.DRY_RUN === "true";
const MAX_FILES = Number(process.env.MAX_FILES_PER_REPO || 1500);
if (!TOKEN) throw new Error("GH_TOKEN belum tersedia. Tambahkan rahasia PLANETBINTANG_TOKEN pada repositori/organisasi.");

const kamus = [
  ["Welcome back", "Selamat datang kembali"], ["Welcome", "Selamat datang"],
  ["Get started", "Mulai"], ["Learn more", "Pelajari selengkapnya"],
  ["Read more", "Baca selengkapnya"], ["See all", "Lihat semua"],
  ["View all", "Lihat semua"], ["Show more", "Tampilkan lebih banyak"],
  ["Show less", "Tampilkan lebih sedikit"], ["Load more", "Muat lebih banyak"],
  ["Sign in", "Masuk"], ["Log in", "Masuk"], ["Sign out", "Keluar"],
  ["Log out", "Keluar"], ["Sign up", "Daftar"], ["Register", "Daftar"],
  ["Create account", "Buat akun"], ["Forgot password", "Lupa kata sandi"],
  ["Reset password", "Atur ulang kata sandi"], ["Save changes", "Simpan perubahan"],
  ["Save", "Simpan"], ["Cancel", "Batal"], ["Close", "Tutup"],
  ["Open", "Buka"], ["Delete", "Hapus"], ["Remove", "Hapus"],
  ["Edit", "Ubah"], ["Update", "Perbarui"], ["Create", "Buat"],
  ["Add new", "Tambah baru"], ["Add", "Tambah"], ["Search", "Cari"],
  ["Search...", "Cari..."], ["Submit", "Kirim"], ["Send", "Kirim"],
  ["Continue", "Lanjutkan"], ["Back", "Kembali"], ["Next", "Berikutnya"],
  ["Previous", "Sebelumnya"], ["Finish", "Selesai"], ["Done", "Selesai"],
  ["Loading...", "Sedang memuat..."], ["Loading", "Memuat"],
  ["Please wait", "Mohon tunggu"], ["Retry", "Coba lagi"],
  ["Try again", "Coba lagi"], ["Refresh", "Muat ulang"],
  ["Home", "Beranda"], ["Dashboard", "Dasbor"], ["Settings", "Pengaturan"],
  ["Profile", "Profil"], ["Account", "Akun"], ["Help", "Bantuan"],
  ["Support", "Dukungan"], ["Contact us", "Hubungi kami"],
  ["About us", "Tentang kami"], ["Documentation", "Dokumentasi"],
  ["Documentation", "Dokumentasi"], ["Features", "Fitur"],
  ["Services", "Layanan"], ["Products", "Produk"], ["Pricing", "Harga"],
  ["Status", "Status"], ["Language", "Bahasa"], ["English", "Inggris"],
  ["Indonesian", "Bahasa Indonesia"], ["Notifications", "Pemberitahuan"],
  ["Messages", "Pesan"], ["Dashboard", "Dasbor"], ["Overview", "Ringkasan"],
  ["Users", "Pengguna"], ["User", "Pengguna"], ["Admin", "Administrator"],
  ["Name", "Nama"], ["Email", "Email"], ["Password", "Kata sandi"],
  ["Username", "Nama pengguna"], ["Description", "Deskripsi"],
  ["Title", "Judul"], ["Content", "Konten"], ["Date", "Tanggal"],
  ["Time", "Waktu"], ["File", "Berkas"], ["Files", "Berkas"],
  ["Folder", "Folder"], ["Upload", "Unggah"], ["Download", "Unduh"],
  ["Success", "Berhasil"], ["Error", "Kesalahan"], ["Warning", "Peringatan"],
  ["Information", "Informasi"], ["Required", "Wajib diisi"],
  ["Optional", "Opsional"], ["Invalid", "Tidak valid"],
  ["Not found", "Tidak ditemukan"], ["Access denied", "Akses ditolak"],
  ["Permission denied", "Izin ditolak"], ["Something went wrong", "Terjadi kesalahan"],
  ["No data available", "Tidak ada data"], ["No results found", "Hasil tidak ditemukan"],
  ["Are you sure?", "Apakah Anda yakin?"], ["Are you sure", "Apakah Anda yakin"],
  ["Thank you", "Terima kasih"], ["Welcome to", "Selamat datang di"],
  ["Select", "Pilih"], ["Choose", "Pilih"], ["All", "Semua"],
  ["None", "Tidak ada"], ["Yes", "Ya"], ["No", "Tidak"],
  ["Enabled", "Diaktifkan"], ["Disabled", "Dinonaktifkan"],
  ["Active", "Aktif"], ["Inactive", "Tidak aktif"],
  ["Online", "Daring"], ["Offline", "Luring"],
  ["Start", "Mulai"], ["Stop", "Hentikan"], ["Pause", "Jeda"],
  ["Resume", "Lanjutkan"], ["Preview", "Pratinjau"], ["Print", "Cetak"],
  ["Export", "Ekspor"], ["Import", "Impor"], ["Copy", "Salin"],
  ["Paste", "Tempel"], ["Cut", "Potong"], ["Select all", "Pilih semua"],
  ["Clear", "Bersihkan"], ["Reset", "Atur ulang"], ["Apply", "Terapkan"],
  ["Filter", "Saring"], ["Sort", "Urutkan"], ["Ascending", "Menaik"],
  ["Descending", "Menurun"], ["Page", "Halaman"], ["of", "dari"]
];

function replaceText(value) {
  let out = value;
  for (const [en, id] of kamus) {
    const escaped = en.replaceAll(".", "\\.").replaceAll("?", "\\?");
    const re = new RegExp("(^|[^\\p{L}\\p{N}_])" + escaped + "(?=$|[^\\p{L}\\p{N}_])", "giu");
    out = out.replace(re, (_, lead) => lead + id);
  }
  return out;
}
function translateJson(value) {
  if (typeof value === "string") return replaceText(value);
  if (Array.isArray(value)) return value.map(translateJson);
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = translateJson(v);
    return out;
  }
  return value;
}
function translateHtml(text) {
  return text.replace(/>([^<>]+)</g, (m, t) => ">" + replaceText(t) + "<")
    .replace(/\b(title|placeholder|aria-label|alt|value)=(["'])(.*?)\2/gi,
      (m, a, q, v) => a + "=" + q + replaceText(v) + q);
}
function translateMarkdown(text) {
  let inFence = false;
  return text.split("\n").map(line => {
    if (/^\s*\`\`\`/.test(line)) { inFence = !inFence; return line; }
    if (inFence || /^\s*<!--/.test(line) || /^\s*\[[^\]]+\]:/.test(line)) return line;
    return line.replace(/\`[^\`]*\`/g, x => x).split(/(\`[^\`]*\`)/g)
      .map((part, i) => i % 2 ? part : replaceText(part)).join("");
  }).join("\n");
}
function translateSource(text) {
  // Hanya menerjemahkan isi string literal; nama variabel/fungsi tetap.
  return text.replace(/(["'])(?:\\.|(?!\1)[^\\])*?\1/g, literal => {
    const q = literal[0], inner = literal.slice(1, -1);
    return q + replaceText(inner) + q;
  });
}
function processFile(path, content) {
  const ext = path.split(".").pop().toLowerCase();
  try {
    if (ext === "json") {
      const parsed = JSON.parse(content);
      const translated = translateJson(parsed);
      if (path.endsWith("/lang/en.json") || path === "lang/en.json") translated.lang = "id";
      return JSON.stringify(translated, null, 2) + "\n";
    }
  } catch { return content; }
  if (["md","mdx","txt","rst"].includes(ext)) return translateMarkdown(content);
  if (["html","htm","svg"].includes(ext)) return translateHtml(content);
  if (["js","mjs","cjs","ts","tsx","jsx","vue","svelte"].includes(ext)) return translateSource(content);
  if (["yml","yaml","toml","ini","properties","xml"].includes(ext)) return translateSource(content);
  return content;
}
async function api(path, options={}) {
  const response = await fetch(API + path, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: "Bearer " + TOKEN,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.headers || {})
    }
  });
  if (!response.ok) throw new Error(response.status + " " + path + ": " + (await response.text()).slice(0,300));
  return response.status === 204 ? null : response.json();
}
async function listRepos() {
  const all = [];
  for (let page=1; page<=10; page++) {
    const batch = await api("/users/" + OWNER + "/repos?per_page=100&page=" + page + "&type=all");
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all.filter(r => r.owner.login.toLowerCase() === OWNER.toLowerCase() && !r.archived);
}
async function processRepo(repo) {
  const branch = repo.default_branch;
  const head = await api("/repos/" + OWNER + "/" + encodeURIComponent(repo.name) + "/git/ref/heads/" + encodeURIComponent(branch));
  const commit = await api("/repos/" + OWNER + "/" + encodeURIComponent(repo.name) + "/git/commits/" + head.object.sha);
  const tree = await api("/repos/" + OWNER + "/" + encodeURIComponent(repo.name) + "/git/trees/" + commit.tree.sha + "?recursive=1");
  const allowed = /\.(json|md|mdx|txt|rst|html?|svg|js|mjs|cjs|ts|tsx|jsx|vue|svelte|ya?ml|toml|ini|properties|xml)$/i;
  const skip = /(^|\/)(node_modules|vendor|dist|build|\.git|coverage|\.next|\.cache)(\/|$)/;
  const changed = [];
  for (const item of tree.tree || []) {
    if (item.type !== "blob" || !allowed.test(item.path) || skip.test(item.path) || (item.size || 0) > 500000) continue;
    if (changed.length >= MAX_FILES) break;
    try {
      const file = await api("/repos/" + OWNER + "/" + encodeURIComponent(repo.name) + "/contents/" + item.path.split("/").map(encodeURIComponent).join("/") + "?ref=" + encodeURIComponent(branch));
      if (file.encoding !== "base64" || !file.content) continue;
      const before = Buffer.from(file.content, "base64").toString("utf8");
      const after = processFile(item.path, before);
      if (after !== before) changed.push({path:item.path, sha:file.sha, content:after});
    } catch (e) { console.error(repo.name, item.path, e.message); }
  }
  if (!changed.length) return {repo:repo.full_name, scanned:(tree.tree||[]).length, changed:0};
  if (DRY_RUN) return {repo:repo.full_name, scanned:(tree.tree||[]).length, changed:changed.length, dry_run:true};
  // Satu komit per repositori; tidak mengubah jalur atau menghapus berkas.
  const blobs = [];
  for (const f of changed) {
    const b = await api("/repos/" + OWNER + "/" + encodeURIComponent(repo.name) + "/git/blobs", {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({content:f.content,encoding:"utf-8"})
    });
    blobs.push({path:f.path,mode:"100644",type:"blob",sha:b.sha});
  }
  const newTree = await api("/repos/" + OWNER + "/" + encodeURIComponent(repo.name) + "/git/trees", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({base_tree:commit.tree.sha,tree:blobs})
  });
  const newCommit = await api("/repos/" + OWNER + "/" + encodeURIComponent(repo.name) + "/git/commits", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({message:"Otomatisasi: terjemahkan teks ke Bahasa Indonesia",tree:newTree.sha,parents:[head.object.sha]})
  });
  await api("/repos/" + OWNER + "/" + encodeURIComponent(repo.name) + "/git/refs/heads/" + encodeURIComponent(branch), {
    method:"PATCH", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({sha:newCommit.sha,force:false})
  });
  return {repo:repo.full_name, scanned:(tree.tree||[]).length, changed:changed.length, commit:newCommit.sha};
}
const repos = await listRepos();
const results = [];
for (const repo of repos) {
  try { results.push(await processRepo(repo)); }
  catch (e) { results.push({repo:repo.full_name,error:e.message}); }
}
await mkdir("laporan", {recursive:true});
await writeFile("laporan/hasil-penerjemahan.json", JSON.stringify({owner:OWNER,generated_at:new Date().toISOString(),dry_run:DRY_RUN,total_repositories:repos.length,results},null,2)+"\n");
console.log(JSON.stringify({total_repositories:repos.length,updated_repositories:results.filter(x=>x.changed>0&&!x.dry_run).length,changed_files:results.reduce((n,x)=>n+(x.changed||0),0),results},null,2));

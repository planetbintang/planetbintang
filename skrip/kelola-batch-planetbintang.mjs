#!/usr/bin/env node
/**
 * Pengelola BATCH PlanetBintang — inspeksi dan validasi saja.
 * Opsi --repair lama ditolak karena membuat manifest/folder baru.
 */
import { execFileSync } from "node:child_process";
import path from "node:path";
const args = process.argv.slice(2);
if (args.includes("--repair")) {
  console.error("Mode --repair dinonaktifkan: kebijakan melarang pembuatan folder atau file baru.");
  console.error("Perbaiki isi berkas yang sudah ada secara langsung setelah temuan diverifikasi.");
  process.exit(2);
}
const run = values => execFileSync("git", values, { encoding: "utf8", maxBuffer: 128 * 1024 * 1024 });
const files = run(["ls-files", "-z"]).split("\0").filter(Boolean);
const ignored = new Set([".git", "node_modules", "vendor", "dist", "build", "coverage"]);
const folders = new Map();
for (const file of files) {
  const parts = file.split("/");
  for (let i = 1; i < parts.length; i++) {
    const parent = parts.slice(0, i);
    if (parent.some(part => ignored.has(part)) || !parent.some(part => /batch/i.test(part))) continue;
    const folder = parent.join("/");
    if (!folders.has(folder)) folders.set(folder, []);
    folders.get(folder).push(file);
  }
}
const owners = [
  [/\b(pb-core|pbbackend|backend|server|infrastructure)\b/i, "PB CORE / BACKEND"],
  [/\b(reic|reic-binary-core|desktop|vmdesktopreic)\b/i, "REIC RUNTIME"],
  [/\b(rile|rilemanajer|rileon|shell)\b/i, "RILE / RILEMANAJER"],
  [/\b(automation|batch|generat|deployment|scripts|monitoring)\b/i, "AUTOMATION CONTROL PLANE"],
  [/\b(protokolpb|protocol|routing|integrasi|integrations)\b/i, "PB PROTOCOL"],
  [/\b(pbdata|data|system_ext|storage)\b/i, "PB DATA / STORAGE"],
  [/\b(galeri|galeri-server|media|assets)\b/i, "GALERI / ASSET ENGINE"],
  [/\b(livecode|development|pembangunan|tools)\b/i, "LIVE CODE / DEVELOPMENT"],
  [/\b(vendordomain|hosting|datacentercloud)\b/i, "INFRASTRUCTURE SERVICES"],
  [/\b(lokalisasi|leksikon|documentation|docs|wiki)\b/i, "LOCALIZATION / DOCUMENTATION"],
  [/\b(chatgpt|aicair|aireber|rag|ai-runtime)\b/i, "AI / INTEGRATION"],
  [/\b(pbsecurity|pbquality|pbtesting|tests)\b/i, "SECURITY / QUALITY / TESTING"]
];
function ownerOf(folder) {
  for (const part of folder.split("/")) for (const [pattern, owner] of owners) if (pattern.test(part)) return owner;
  return "BELUM TERPETAKAN";
}
const rows = [...folders].map(([folder, members]) => {
  const direct = members.filter(file => path.posix.dirname(file) === folder);
  const names = direct.map(file => path.posix.basename(file));
  const hasEntry = names.some(name => /^(index|main|run|execute|worker|orchestrator|pemeriksa)\.(mjs|cjs|js|py|sh)$/i.test(name));
  const hasDocs = names.some(name => /^readme\.(md|txt)$/i.test(name) || /^batch\.(md|txt)$/i.test(name));
  const hasConfig = names.some(name => /^(batch\.config\.json|package\.json)$/i.test(name));
  const hasTests = members.some(file => /(^|\/)(tests?|__tests__|spec)\//i.test(file) || /\.(test|spec)\.(mjs|cjs|js|py)$/i.test(file));
  const coreOwner = ownerOf(folder), missing = [];
  if (!hasEntry) missing.push("titik_masuk");
  if (!hasDocs) missing.push("dokumentasi");
  if (!hasConfig) missing.push("konfigurasi");
  if (!hasTests) missing.push("pengujian");
  if (coreOwner === "BELUM TERPETAKAN") missing.push("pemilik_sistem_inti");
  return { folder, coreOwner, trackedFiles: members.length, hasEntry, hasDocs, hasConfig, hasTests, missing,
    status: missing.length ? "perlu_perbaikan" : "siap_ditinjau" };
}).sort((a,b) => a.folder.localeCompare(b.folder));
console.log(JSON.stringify({
  schemaVersion: 2, repository: "planetbintang/.L", mode: "audit-read-only",
  trackedFiles: files.length, batchFolderCount: rows.length,
  readyForReview: rows.filter(row => row.status === "siap_ditinjau").length,
  needsRepair: rows.filter(row => row.status === "perlu_perbaikan").length,
  policy: "Tidak ada folder/file dibuat, ditimpa, dipindah, dihapus, atau diganti nama.",
  folders: rows
}, null, 2));
